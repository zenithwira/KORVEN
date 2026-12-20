/** Shared (client + server) enquiry types and validation. */
export const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export interface SummarySection {
  title: string;
  rows: [string, string][];
}

export interface Customer {
  name: string;
  company: string;
  email: string;
  country: string;
  whatsapp: string;
}

export interface EnquiryPayload {
  kind: "contact" | "configurator";
  idempotencyKey: string;
  startedAt: number;
  /** Honeypot — must stay empty. */
  website: string;
  customer: Customer;
  contact?: { category: string; quantity: string; description: string; product?: string };
  configurator?: { sections: SummarySection[]; text: string };
}

export const GARMENT_CATEGORIES = [
  "Oversized T-shirts",
  "Hoodies",
  "Sweatshirts",
  "Joggers",
  "Custom Garments",
  "Multiple categories / not sure yet",
] as const;

export const QUANTITY_BANDS = ["Under 100 pieces", "100–300 pieces", "300–1,000 pieces", "1,000+ pieces", "Not sure yet"] as const;

export type FieldErrors = Record<string, string>;

export function validateCustomer(c: Customer): FieldErrors {
  const e: FieldErrors = {};
  const name = c.name.trim();
  if (!name) e.name = "Please enter your full name.";
  else if (name.length < 2) e.name = "Your name looks too short.";
  else if (name.length > 120) e.name = "Please shorten your name.";
  if (!c.company.trim()) e.company = "Tell us the company or brand name.";
  else if (c.company.length > 160) e.company = "Please shorten the company name.";
  const email = c.email.trim();
  if (!email) e.email = "A business email is required so we can reply.";
  else if (!EMAIL_RE.test(email) || email.length > 200) e.email = "Enter a valid email address, e.g. name@brand.com.";
  if (!c.country.trim()) e.country = "Please enter your country.";
  else if (c.country.length > 80) e.country = "Please shorten the country name.";
  const wa = c.whatsapp.trim();
  if (wa && !/^\+?[\d\s().-]{7,20}$/.test(wa)) e.whatsapp = "Use digits with an optional + prefix, e.g. +44 7000 000000.";
  return e;
}

export function validateContact(p: NonNullable<EnquiryPayload["contact"]>): FieldErrors {
  const e: FieldErrors = {};
  if (!p.category.trim()) e.category = "Choose the closest garment category.";
  if (!p.quantity.trim()) e.quantity = "An estimate is fine — choose a range.";
  const d = p.description.trim();
  if (!d) e.description = "Describe what you'd like to develop.";
  else if (d.length < 20) e.description = "Add a little more detail (at least 20 characters).";
  else if (d.length > 5000) e.description = "Please keep the description under 5,000 characters.";
  return e;
}

export function newIdempotencyKey() {
  if (typeof crypto !== "undefined" && "randomUUID" in crypto) return crypto.randomUUID();
  return `k-${Date.now()}-${Math.random().toString(36).slice(2)}`;
}

export interface SubmitResult {
  ok: boolean;
  reference?: string;
  error?: string;
  code?: "not_configured" | "validation" | "rate_limited" | "network" | "server" | "spam";
  fieldErrors?: FieldErrors;
}

/** POST an enquiry to the server-side handler. Never reports success unless the server confirms delivery. */
export async function submitEnquiry(
  payload: EnquiryPayload,
  files: { artwork?: File[]; reference?: File[]; preview?: Blob[] },
): Promise<SubmitResult> {
  const fd = new FormData();
  fd.set("payload", JSON.stringify(payload));
  files.artwork?.forEach((f) => fd.append("artwork", f, f.name));
  files.reference?.forEach((f) => fd.append("reference", f, f.name));
  files.preview?.forEach((b, i) => fd.append("preview", b, `preview-${i === 0 ? "front" : "back"}.jpg`));

  const ctrl = new AbortController();
  const timer = setTimeout(() => ctrl.abort(), 60_000);
  try {
    const res = await fetch("/api/enquiry", { method: "POST", body: fd, signal: ctrl.signal });
    let data: Record<string, unknown> = {};
    try {
      data = await res.json();
    } catch {
      /* non-JSON response */
    }
    if (res.ok && data.ok === true && typeof data.reference === "string") {
      return { ok: true, reference: data.reference };
    }
    return {
      ok: false,
      code: (data.code as SubmitResult["code"]) ?? "server",
      error: (data.error as string) ?? "The enquiry could not be sent. Please try again.",
      fieldErrors: data.fieldErrors as FieldErrors | undefined,
    };
  } catch (err) {
    const aborted = err instanceof DOMException && err.name === "AbortError";
    return {
      ok: false,
      code: "network",
      error: aborted
        ? "The request took too long. Check your connection and try again — nothing was confirmed as sent."
        : "We couldn't reach the server. Check your connection and try again — nothing was confirmed as sent.",
    };
  } finally {
    clearTimeout(timer);
  }
}
