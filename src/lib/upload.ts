/**
 * Upload rules shared by the client (instant feedback) and the server
 * (authoritative re-validation). Limits are configurable through
 * NEXT_PUBLIC_* variables.
 *
 * NOTE: Vercel serverless functions accept request bodies up to ~4.5 MB, so the
 * default combined budget is kept below that. Raise it only if you host elsewhere.
 */
const num = (v: string | undefined, fallback: number) => {
  const n = Number(v);
  return Number.isFinite(n) && n > 0 ? n : fallback;
};

export const MAX_FILE_BYTES = Math.round(num(process.env.NEXT_PUBLIC_MAX_UPLOAD_MB, 2) * 1024 * 1024);
export const MAX_TOTAL_BYTES = Math.round(num(process.env.NEXT_PUBLIC_MAX_TOTAL_UPLOAD_MB, 4) * 1024 * 1024);
export const MAX_ARTWORK_FILES = 6;
export const MAX_REFERENCE_FILES = 3;

export const ARTWORK_ACCEPT = ".png,.jpg,.jpeg,.svg,image/png,image/jpeg,image/svg+xml";
export const REFERENCE_ACCEPT = ".png,.jpg,.jpeg,.svg,.pdf,image/png,image/jpeg,image/svg+xml,application/pdf";

export type UploadKind = "png" | "jpg" | "svg" | "pdf";

export const MIME_BY_KIND: Record<UploadKind, string> = {
  png: "image/png",
  jpg: "image/jpeg",
  svg: "image/svg+xml",
  pdf: "application/pdf",
};

export function formatBytes(n: number) {
  if (n < 1024) return `${n} B`;
  if (n < 1024 * 1024) return `${(n / 1024).toFixed(0)} KB`;
  return `${(n / 1024 / 1024).toFixed(1)} MB`;
}

export function kindFromName(name: string): UploadKind | null {
  const ext = name.toLowerCase().split(".").pop();
  if (ext === "png") return "png";
  if (ext === "jpg" || ext === "jpeg") return "jpg";
  if (ext === "svg") return "svg";
  if (ext === "pdf") return "pdf";
  return null;
}

/** Detect the real file type from magic bytes — never trust the extension alone. */
export function sniff(bytes: Uint8Array): UploadKind | null {
  if (bytes.length > 8 && bytes[0] === 0x89 && bytes[1] === 0x50 && bytes[2] === 0x4e && bytes[3] === 0x47) return "png";
  if (bytes.length > 3 && bytes[0] === 0xff && bytes[1] === 0xd8 && bytes[2] === 0xff) return "jpg";
  if (bytes.length > 4 && bytes[0] === 0x25 && bytes[1] === 0x50 && bytes[2] === 0x44 && bytes[3] === 0x46) return "pdf";
  const head = new TextDecoder().decode(bytes.slice(0, 600)).trimStart().toLowerCase();
  if (head.startsWith("<svg") || (head.startsWith("<?xml") && head.includes("<svg")) || head.includes("<svg")) return "svg";
  return null;
}

/** Conservative SVG screening: rejects anything that can execute or fetch. */
export function svgProblem(text: string): string | null {
  const t = text.toLowerCase();
  if (!t.includes("<svg")) return "This file doesn't look like a valid SVG.";
  const banned: [RegExp, string][] = [
    [/<script/, "scripts"],
    [/<foreignobject/, "embedded HTML"],
    [/<iframe|<embed|<object/, "embedded content"],
    [/\son[a-z]+\s*=/, "event handlers"],
    [/javascript:/, "script links"],
    [/<!entity|<!doctype[^>]*\[/, "entity declarations"],
    [/(?:xlink:)?href\s*=\s*["']\s*(?:https?:)?\/\//, "external references"],
    [/url\(\s*["']?\s*(?:https?:)?\/\//, "external references"],
    [/@import/, "external stylesheets"],
  ];
  for (const [re, what] of banned) {
    if (re.test(t)) return `SVG files containing ${what} can't be accepted. Export a plain SVG (outlined text, no scripts or external links).`;
  }
  return null;
}

export interface FileCheck {
  ok: boolean;
  kind?: UploadKind;
  error?: string;
}

/** Validate a single file. `allowed` limits the accepted kinds. */
export async function checkFile(file: File, allowed: UploadKind[]): Promise<FileCheck> {
  if (file.size === 0) return { ok: false, error: `“${file.name}” is empty.` };
  if (file.size > MAX_FILE_BYTES)
    return { ok: false, error: `“${file.name}” is ${formatBytes(file.size)}. The limit is ${formatBytes(MAX_FILE_BYTES)} per file.` };
  const byName = kindFromName(file.name);
  if (!byName || !allowed.includes(byName))
    return { ok: false, error: `“${file.name}” isn't a supported format. Use ${allowed.map((k) => k.toUpperCase()).join(", ")}.` };
  const buf = new Uint8Array(await file.arrayBuffer());
  const real = sniff(buf);
  if (!real || !allowed.includes(real) || (real !== byName && !(real === "jpg" && byName === "jpg")))
    return { ok: false, error: `“${file.name}” doesn't match its file type. Please re-export it and try again.` };
  if (real === "svg") {
    const problem = svgProblem(new TextDecoder().decode(buf));
    if (problem) return { ok: false, error: problem };
  }
  return { ok: true, kind: real };
}
