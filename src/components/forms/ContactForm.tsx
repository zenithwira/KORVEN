"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import {
  GARMENT_CATEGORIES,
  QUANTITY_BANDS,
  newIdempotencyKey,
  submitEnquiry,
  validateContact,
  validateCustomer,
  type FieldErrors,
  type SubmitResult,
} from "@/lib/enquiry";
import { MAX_FILE_BYTES, MAX_REFERENCE_FILES, MAX_TOTAL_BYTES, REFERENCE_ACCEPT, checkFile, formatBytes } from "@/lib/upload";
import { cn } from "@/lib/cn";

interface Values {
  name: string;
  company: string;
  email: string;
  country: string;
  whatsapp: string;
  category: string;
  quantity: string;
  description: string;
}

function Field({ id, label, required, error, hint, children }: { id: string; label: string; required?: boolean; error?: string; hint?: string; children: React.ReactNode }) {
  return (
    <div>
      <label htmlFor={id} className="label text-stone">
        {label}
        {required ? <span aria-hidden="true"> *</span> : <span className="normal-case tracking-normal"> (optional)</span>}
      </label>
      {children}
      {hint && !error && <p className="mt-1.5 text-sm text-stone">{hint}</p>}
      {error && (
        <p id={`${id}-err`} className="mt-1.5 text-sm font-medium text-[#a03a2a]">
          {error}
        </p>
      )}
    </div>
  );
}

export function ContactForm({ initialCategory, product }: { initialCategory?: string; product?: { slug: string; name: string } }) {
  const [v, setV] = useState<Values>({
    name: "",
    company: "",
    email: "",
    country: "",
    whatsapp: "",
    category: GARMENT_CATEGORIES.includes(initialCategory as (typeof GARMENT_CATEGORIES)[number]) ? (initialCategory as string) : "",
    quantity: "",
    description: product ? `I'd like to know more about the ${product.name}.\n\n` : "",
  });
  const [errors, setErrors] = useState<FieldErrors>({});
  const [files, setFiles] = useState<File[]>([]);
  const [fileErrors, setFileErrors] = useState<string[]>([]);
  const [honey, setHoney] = useState("");
  const [busy, setBusy] = useState(false);
  const [result, setResult] = useState<SubmitResult | null>(null);
  const startedAt = useRef(Date.now());
  const key = useRef(newIdempotencyKey());
  const formRef = useRef<HTMLFormElement>(null);

  const bind = (k: keyof Values) => ({
    id: `f-${k}`,
    value: v[k],
    onChange: (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
      setV((s) => ({ ...s, [k]: e.target.value }));
      if (errors[k]) setErrors((er) => ({ ...er, [k]: "" }));
    },
    "aria-invalid": errors[k] ? (true as const) : undefined,
    "aria-describedby": errors[k] ? `f-${k}-err` : undefined,
    className: "field text-carbon",
  });

  const addFiles = async (list: FileList | null) => {
    if (!list?.length) return;
    const errs: string[] = [];
    const next = [...files];
    for (const f of Array.from(list)) {
      if (next.length >= MAX_REFERENCE_FILES) {
        errs.push(`You can attach up to ${MAX_REFERENCE_FILES} reference files.`);
        break;
      }
      const chk = await checkFile(f, ["png", "jpg", "svg", "pdf"]);
      if (!chk.ok) {
        errs.push(chk.error!);
        continue;
      }
      if (next.reduce((n, x) => n + x.size, 0) + f.size > MAX_TOTAL_BYTES - 512 * 1024) {
        errs.push(`Adding “${f.name}” would exceed the combined limit of ${formatBytes(MAX_TOTAL_BYTES - 512 * 1024)}.`);
        continue;
      }
      next.push(f);
    }
    setFiles(next);
    setFileErrors(errs);
  };

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (busy) return;
    setResult(null);
    const er: FieldErrors = {
      ...validateCustomer({ name: v.name, company: v.company, email: v.email, country: v.country, whatsapp: v.whatsapp }),
      ...validateContact({ category: v.category, quantity: v.quantity, description: v.description }),
    };
    setErrors(er);
    const first = Object.keys(er).find((k) => er[k]);
    if (first) {
      formRef.current?.querySelector<HTMLElement>(`#f-${first}`)?.focus();
      return;
    }
    setBusy(true);
    const res = await submitEnquiry(
      {
        kind: "contact",
        idempotencyKey: key.current,
        startedAt: startedAt.current,
        website: honey,
        customer: { name: v.name, company: v.company, email: v.email, country: v.country, whatsapp: v.whatsapp },
        contact: { category: v.category, quantity: v.quantity, description: v.description, product: product?.name },
      },
      { reference: files },
    );
    setBusy(false);
    setResult(res);
    if (res.fieldErrors) setErrors(res.fieldErrors);
    // a fresh key after a definite failure; keep it after network errors so a retry can't double-send
    if (!res.ok && res.code !== "network") key.current = newIdempotencyKey();
  };

  if (result?.ok) {
    return (
      <div role="status" className="border border-carbon p-8 sm:p-12">
        <h2 className="display display-md">Thank you, {v.name.trim().split(" ")[0]}.</h2>
        <p className="mt-4 text-stone">Your enquiry was accepted by our enquiry system and passed to the KORVEN team. Keep this reference for any follow-up:</p>
        <p className="mt-5 inline-block border border-carbon px-4 py-3 font-mono text-lg tracking-widest">{result.reference}</p>
        <p className="mt-5 text-sm text-stone">We&apos;ll reply to {v.email.trim()} after reviewing your brief.</p>
        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <Link href="/configurator" className="btn btn-carbon">
            <span>Build a garment brief</span>
            <span className="arrow" aria-hidden="true">→</span>
          </Link>
          <Link href="/products" className="btn btn-line-carbon">
            <span>Browse products</span>
          </Link>
        </div>
      </div>
    );
  }

  return (
    <form ref={formRef} onSubmit={onSubmit} noValidate className="space-y-7" aria-describedby={result && !result.ok ? "form-fail" : undefined}>
      {product && (
        <p className="border-l-2 border-earth-deep bg-carbon/5 px-4 py-3 text-sm">
          Enquiring about: <strong>{product.name}</strong>
        </p>
      )}
      <div className="grid gap-7 sm:grid-cols-2">
        <Field id="f-name" label="Full name" required error={errors.name}>
          <input {...bind("name")} autoComplete="name" />
        </Field>
        <Field id="f-company" label="Company / brand" required error={errors.company}>
          <input {...bind("company")} autoComplete="organization" />
        </Field>
        <Field id="f-email" label="Business email" required error={errors.email}>
          <input {...bind("email")} type="email" inputMode="email" autoComplete="email" />
        </Field>
        <Field id="f-country" label="Country" required error={errors.country}>
          <input {...bind("country")} autoComplete="country-name" />
        </Field>
        <Field id="f-category" label="Garment category" required error={errors.category}>
          <select {...bind("category")}>
            <option value="">Select a category</option>
            {GARMENT_CATEGORIES.map((c) => (
              <option key={c} value={c}>
                {c}
              </option>
            ))}
          </select>
        </Field>
        <Field id="f-quantity" label="Estimated quantity" required error={errors.quantity} hint="A rough estimate is enough.">
          <select {...bind("quantity")}>
            <option value="">Select a range</option>
            {QUANTITY_BANDS.map((c) => (
              <option key={c} value={c}>
                {c}
              </option>
            ))}
          </select>
        </Field>
      </div>

      <Field id="f-description" label="Project description" required error={errors.description} hint="Garments, fabrics, branding, timing — whatever helps us understand the brief.">
        <textarea {...bind("description")} maxLength={5000} rows={6} />
      </Field>

      <div className="grid gap-7 sm:grid-cols-2">
        <Field id="f-whatsapp" label="WhatsApp number" error={errors.whatsapp} hint="Include the country code.">
          <input {...bind("whatsapp")} type="tel" inputMode="tel" autoComplete="tel" />
        </Field>

        <div>
          <label htmlFor="f-files" className="label text-stone">
            Reference files <span className="normal-case tracking-normal">(optional)</span>
          </label>
          <input
            id="f-files"
            type="file"
            multiple
            accept={REFERENCE_ACCEPT}
            onChange={(e) => {
              void addFiles(e.target.files);
              e.target.value = "";
            }}
            className="mt-2 block w-full cursor-pointer text-sm file:mr-4 file:cursor-pointer file:border file:border-carbon file:bg-transparent file:px-4 file:py-2.5 file:text-xs file:font-semibold file:uppercase file:tracking-widest file:text-carbon hover:file:bg-carbon hover:file:text-bone"
            aria-describedby="f-files-hint"
          />
          <p id="f-files-hint" className="mt-1.5 text-sm text-stone">
            PNG, JPG, SVG or PDF · up to {formatBytes(MAX_FILE_BYTES)} each · {MAX_REFERENCE_FILES} files.
          </p>
        </div>
      </div>

      {fileErrors.length > 0 && (
        <ul role="alert" className="space-y-1 text-sm font-medium text-[#a03a2a]">
          {fileErrors.map((e, i) => (
            <li key={i}>{e}</li>
          ))}
        </ul>
      )}
      {files.length > 0 && (
        <ul className="divide-y divide-carbon/20 border-y border-carbon/20" aria-label="Attached files">
          {files.map((f, i) => (
            <li key={f.name + i} className="flex items-center justify-between gap-4 py-2.5 text-sm">
              <span className="min-w-0 truncate">
                {f.name} <span className="text-stone">· {formatBytes(f.size)}</span>
              </span>
              <button type="button" className="ulink label shrink-0 py-2" onClick={() => setFiles((x) => x.filter((_, j) => j !== i))} aria-label={`Remove ${f.name}`}>
                Remove
              </button>
            </li>
          ))}
        </ul>
      )}

      {/* honeypot */}
      <div aria-hidden="true" className="absolute left-[-9999px] h-0 w-0 overflow-hidden">
        <label>
          Website
          <input tabIndex={-1} autoComplete="off" value={honey} onChange={(e) => setHoney(e.target.value)} />
        </label>
      </div>

      {result && !result.ok && (
        <div id="form-fail" role="alert" className="border border-[#a03a2a] bg-[#a03a2a]/10 p-4 text-sm">
          <p className="font-semibold">Your enquiry was not sent.</p>
          <p className="mt-1">{result.error}</p>
        </div>
      )}

      <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
        <button type="submit" className={cn("btn btn-carbon w-full sm:w-auto")} disabled={busy} aria-busy={busy}>
          <span>{busy ? "Sending…" : "Send enquiry"}</span>
          {!busy && <span className="arrow" aria-hidden="true">→</span>}
        </button>
        <p className="text-sm text-stone">
          By sending, you agree to our{" "}
          <Link href="/privacy" className="underline underline-offset-4">
            Privacy Policy
          </Link>
          .
        </p>
      </div>
    </form>
  );
}
