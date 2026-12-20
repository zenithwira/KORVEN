import { NextResponse } from "next/server";
import {
  validateContact,
  validateCustomer,
  type EnquiryPayload,
  type SummarySection,
} from "@/lib/enquiry";
import { MAX_FILE_BYTES, MAX_TOTAL_BYTES, MAX_ARTWORK_FILES, MAX_REFERENCE_FILES, sniff, svgProblem, type UploadKind } from "@/lib/upload";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

/**
 * Enquiry delivery. Configuration (server-side only):
 *   RESEND_API_KEY       — API key from resend.com
 *   ENQUIRY_TO_EMAIL     — inbox that receives enquiries (comma-separate for several)
 *   ENQUIRY_FROM_EMAIL   — verified sender, e.g. "KORVEN Enquiries <enquiries@your-domain.com>"
 * See SETUP.md.
 */

const hits = new Map<string, number[]>();
const recent = new Map<string, { at: number; reference: string }>();
const WINDOW = 10 * 60 * 1000;
const MAX_HITS = 6;

function limited(ip: string) {
  const now = Date.now();
  const list = (hits.get(ip) ?? []).filter((t) => now - t < WINDOW);
  list.push(now);
  hits.set(ip, list);
  if (hits.size > 2000) for (const [k, v] of hits) if (!v.some((t) => now - t < WINDOW)) hits.delete(k);
  return list.length > MAX_HITS;
}

const esc = (s: string) =>
  s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

const fail = (status: number, code: string, error: string, extra?: object) =>
  NextResponse.json({ ok: false, code, error, ...extra }, { status });

interface Checked {
  filename: string;
  content: string; // base64
  size: number;
}

async function readFiles(
  fd: FormData,
  field: string,
  allowed: UploadKind[],
  max: number,
): Promise<{ files: Checked[]; error?: string }> {
  const raw = fd.getAll(field).filter((v): v is File => typeof v !== "string");
  if (raw.length > max) return { files: [], error: `Too many ${field} files (maximum ${max}).` };
  const out: Checked[] = [];
  for (const f of raw) {
    if (f.size === 0) return { files: [], error: `“${f.name}” is empty.` };
    if (f.size > MAX_FILE_BYTES) return { files: [], error: `“${f.name}” exceeds the per-file size limit.` };
    const buf = Buffer.from(await f.arrayBuffer());
    const kind = sniff(new Uint8Array(buf));
    if (!kind || !allowed.includes(kind)) return { files: [], error: `“${f.name}” is not a supported file type.` };
    if (kind === "svg") {
      const p = svgProblem(buf.toString("utf8"));
      if (p) return { files: [], error: `“${f.name}”: ${p}` };
    }
    const safeName = f.name.replace(/[^\w.\- ]+/g, "_").slice(0, 80) || `file.${kind}`;
    out.push({ filename: safeName, content: buf.toString("base64"), size: buf.length });
  }
  return { files: out };
}

function table(sections: SummarySection[]) {
  return sections
    .map(
      (s) => `
    <h3 style="margin:24px 0 8px;font:600 13px/1.2 monospace;letter-spacing:.12em;text-transform:uppercase;color:#595852">${esc(s.title)}</h3>
    <table style="border-collapse:collapse;width:100%">${s.rows
      .map(
        ([k, v]) =>
          `<tr><td style="padding:6px 12px 6px 0;border-bottom:1px solid #e4e0d6;color:#77766f;vertical-align:top;width:34%">${esc(k)}</td><td style="padding:6px 0;border-bottom:1px solid #e4e0d6;white-space:pre-wrap">${esc(v)}</td></tr>`,
      )
      .join("")}</table>`,
    )
    .join("");
}

export async function POST(req: Request) {
  const ip = (req.headers.get("x-forwarded-for") ?? "unknown").split(",")[0].trim();
  if (limited(ip)) return fail(429, "rate_limited", "Too many enquiries from this connection. Please wait a few minutes and try again.");

  const declared = Number(req.headers.get("content-length") ?? 0);
  if (declared > MAX_TOTAL_BYTES + 1.5 * 1024 * 1024) {
    return fail(413, "validation", "The attached files are too large. Reduce the artwork size and try again.");
  }

  let fd: FormData;
  try {
    fd = await req.formData();
  } catch {
    return fail(400, "validation", "The enquiry could not be read. Please try again.");
  }

  let payload: EnquiryPayload;
  try {
    payload = JSON.parse(String(fd.get("payload") ?? ""));
  } catch {
    return fail(400, "validation", "The enquiry could not be read. Please try again.");
  }

  if (payload.kind !== "contact" && payload.kind !== "configurator") return fail(400, "validation", "Unknown enquiry type.");
  if (payload.website) return fail(400, "spam", "This enquiry could not be accepted.");
  if (typeof payload.startedAt !== "number" || Date.now() - payload.startedAt < 2500) {
    return fail(400, "spam", "That was very quick — please review the form and submit again.");
  }
  if (typeof payload.idempotencyKey !== "string" || payload.idempotencyKey.length < 8 || payload.idempotencyKey.length > 80) {
    return fail(400, "validation", "Invalid submission token. Please reload and try again.");
  }

  const customer = {
    name: String(payload.customer?.name ?? ""),
    company: String(payload.customer?.company ?? ""),
    email: String(payload.customer?.email ?? ""),
    country: String(payload.customer?.country ?? ""),
    whatsapp: String(payload.customer?.whatsapp ?? ""),
  };
  const fieldErrors = validateCustomer(customer);
  if (payload.kind === "contact") {
    if (!payload.contact) return fail(400, "validation", "Missing enquiry details.");
    Object.assign(
      fieldErrors,
      validateContact({
        category: String(payload.contact.category ?? ""),
        quantity: String(payload.contact.quantity ?? ""),
        description: String(payload.contact.description ?? ""),
      }),
    );
  } else if (!payload.configurator || !Array.isArray(payload.configurator.sections)) {
    return fail(400, "validation", "Missing configuration details.");
  }
  if (Object.keys(fieldErrors).length) return fail(422, "validation", "Please check the highlighted fields.", { fieldErrors });

  // files
  const artwork = await readFiles(fd, "artwork", ["png", "jpg", "svg"], MAX_ARTWORK_FILES);
  const reference = await readFiles(fd, "reference", ["png", "jpg", "svg", "pdf"], MAX_REFERENCE_FILES);
  const preview = await readFiles(fd, "preview", ["jpg", "png"], 2);
  const bad = artwork.error || reference.error || preview.error;
  if (bad) return fail(422, "validation", bad);
  const total = [...artwork.files, ...reference.files, ...preview.files].reduce((n, f) => n + f.size, 0);
  if (total > MAX_TOTAL_BYTES + 1024 * 1024) return fail(413, "validation", "The combined file size is too large. Remove or compress some files and try again.");

  // duplicate protection
  const now = Date.now();
  for (const [k, v] of recent) if (now - v.at > 30 * 60 * 1000) recent.delete(k);
  const dupe = recent.get(payload.idempotencyKey);
  if (dupe) return NextResponse.json({ ok: true, reference: dupe.reference, duplicate: true });

  // delivery configuration
  const apiKey = process.env.RESEND_API_KEY;
  const to = (process.env.ENQUIRY_TO_EMAIL ?? "")
    .split(",")
    .map((s) => s.trim())
    .filter(Boolean);
  const from = process.env.ENQUIRY_FROM_EMAIL || "KORVEN Enquiries <onboarding@resend.dev>";
  if (!apiKey || !to.length) {
    console.error("[enquiry] Delivery not configured: set RESEND_API_KEY and ENQUIRY_TO_EMAIL.");
    return fail(
      503,
      "not_configured",
      "Online enquiries aren't switched on yet, so nothing was sent. Please copy your summary and contact us directly, or try again later.",
    );
  }

  const isCfg = payload.kind === "configurator";
  const subject = isCfg
    ? `Configurator enquiry — ${customer.company} (${customer.name})`
    : `Project enquiry — ${customer.company} (${customer.name})`;

  const detailSections: SummarySection[] = [
    {
      title: "Customer",
      rows: [
        ["Name", customer.name],
        ["Company / brand", customer.company],
        ["Email", customer.email],
        ["Country", customer.country],
        ["WhatsApp", customer.whatsapp || "—"],
      ],
    },
  ];
  if (payload.kind === "contact" && payload.contact) {
    detailSections.push({
      title: "Project",
      rows: [
        ["Garment category", String(payload.contact.category)],
        ["Estimated quantity", String(payload.contact.quantity)],
        ...(payload.contact.product ? ([["Product of interest", String(payload.contact.product)]] as [string, string][]) : []),
        ["Description", String(payload.contact.description)],
      ],
    });
  } else if (payload.configurator) {
    for (const s of payload.configurator.sections.slice(0, 12)) {
      detailSections.push({
        title: String(s.title).slice(0, 80),
        rows: (Array.isArray(s.rows) ? s.rows : []).slice(0, 40).map(([k, v]) => [String(k).slice(0, 120), String(v).slice(0, 2000)] as [string, string]),
      });
    }
  }
  const attachments = [...artwork.files, ...reference.files, ...preview.files];
  const fileNote = attachments.length
    ? `<p style="margin-top:24px;color:#595852">Attachments: ${attachments.map((f) => esc(f.filename)).join(", ")}</p>`
    : isCfg
      ? `<p style="margin-top:24px;color:#595852">No artwork files or preview images were attached.</p>`
      : "";
  const html = `<div style="font:15px/1.5 -apple-system,Segoe UI,Helvetica,Arial,sans-serif;color:#171717;max-width:640px">
    <h2 style="margin:0 0 4px;font-size:20px">${esc(subject)}</h2>${table(detailSections)}${fileNote}</div>`;
  const text = detailSections.map((s) => `${s.title.toUpperCase()}\n${s.rows.map(([k, v]) => `${k}: ${v}`).join("\n")}`).join("\n\n");

  try {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
        "Idempotency-Key": payload.idempotencyKey,
      },
      body: JSON.stringify({
        from,
        to,
        reply_to: customer.email.trim(),
        subject,
        html,
        text,
        attachments: attachments.map((f) => ({ filename: f.filename, content: f.content })),
      }),
      signal: AbortSignal.timeout(30_000),
    });
    const data = (await res.json().catch(() => ({}))) as { id?: string; message?: string };
    if (!res.ok || !data.id) {
      console.error("[enquiry] Resend rejected the message:", res.status, data.message);
      return fail(502, "server", "We couldn't deliver your enquiry just now. Nothing was sent — please try again shortly.");
    }
    const d = new Date();
    const reference = `KRV-${d.getUTCFullYear()}${String(d.getUTCMonth() + 1).padStart(2, "0")}${String(d.getUTCDate()).padStart(2, "0")}-${data.id.replace(/[^a-z0-9]/gi, "").slice(0, 6).toUpperCase()}`;
    recent.set(payload.idempotencyKey, { at: now, reference });
    return NextResponse.json({ ok: true, reference });
  } catch (err) {
    console.error("[enquiry] Delivery error:", err);
    return fail(502, "server", "We couldn't deliver your enquiry just now. Nothing was sent — please try again shortly.");
  }
}
