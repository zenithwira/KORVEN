"use client";

import { useRef, useState } from "react";
import { GarmentPreview } from "./GarmentPreview";
import { buildSections, buildWhatsAppText, sectionsToText } from "./summary";
import type { Artwork, ConfigState } from "./data";
import { newIdempotencyKey, submitEnquiry, validateCustomer, type Customer, type FieldErrors, type SubmitResult } from "@/lib/enquiry";
import { WHATSAPP_NUMBER, whatsappLink } from "@/lib/site";
import { cn } from "@/lib/cn";

export type StepId = "garment" | "material" | "branding" | "production" | "review";

function hash(s: string) {
  let h = 5381;
  for (let i = 0; i < s.length; i++) h = ((h << 5) + h + s.charCodeAt(i)) | 0;
  return (h >>> 0).toString(36);
}

function Field({
  id,
  label,
  error,
  required,
  hint,
  children,
}: {
  id: string;
  label: string;
  error?: string;
  required?: boolean;
  hint?: string;
  children: React.ReactNode;
}) {
  return (
    <div>
      <label htmlFor={id} className="label text-ash">
        {label}
        {required ? <span aria-hidden="true"> *</span> : <span className="normal-case tracking-normal"> (optional)</span>}
      </label>
      {children}
      {hint && !error && <p className="mt-1 text-sm text-ash">{hint}</p>}
      {error && (
        <p id={`${id}-err`} className="mt-1 text-sm text-[#e08a78]">
          {error}
        </p>
      )}
    </div>
  );
}

export function ReviewPanel({
  state,
  artworks,
  onEdit,
  onReset,
  getPreviews,
}: {
  state: ConfigState;
  artworks: Artwork[];
  onEdit: (s: StepId) => void;
  onReset: () => void;
  getPreviews: () => Promise<Blob[]>;
}) {
  const [customer, setCustomer] = useState<Customer>({ name: "", company: "", email: "", country: "", whatsapp: "" });
  const [errors, setErrors] = useState<FieldErrors>({});
  const [honey, setHoney] = useState("");
  const [busy, setBusy] = useState(false);
  const [result, setResult] = useState<SubmitResult | null>(null);
  const [copied, setCopied] = useState<"ok" | "fail" | null>(null);
  const [waOpened, setWaOpened] = useState(false);
  const startedAt = useRef(Date.now());
  const baseKey = useRef(newIdempotencyKey());

  const sections = buildSections(state, artworks);
  const text = sectionsToText(sections);
  const qty = Number(state.quantity);
  const missingArt = state.elements.filter((e) => !e.artworkId).length;
  const wa = WHATSAPP_NUMBER;

  const set = (k: keyof Customer) => (e: React.ChangeEvent<HTMLInputElement>) => {
    setCustomer((c) => ({ ...c, [k]: e.target.value }));
    if (errors[k]) setErrors((er) => ({ ...er, [k]: "" }));
  };

  const inputProps = (k: keyof Customer) => ({
    id: `c-${k}`,
    value: customer[k],
    onChange: set(k),
    className: "field text-bone",
    "aria-invalid": errors[k] ? (true as const) : undefined,
    "aria-describedby": errors[k] ? `c-${k}-err` : undefined,
  });

  const validate = (needQty: boolean) => {
    const e = validateCustomer(customer);
    if (needQty && !(Number.isInteger(qty) && qty > 0)) e.quantity = "Add an estimated quantity in the Production step.";
    setErrors(e);
    return e;
  };

  const sendEmail = async () => {
    if (busy) return;
    setResult(null);
    const e = validate(true);
    if (Object.keys(e).length) {
      document.getElementById("review-form")?.scrollIntoView({ behavior: "smooth", block: "start" });
      return;
    }
    setBusy(true);
    const used = artworks.filter((a) => state.elements.some((el) => el.artworkId === a.id));
    const previews = await getPreviews();
    const res = await submitEnquiry(
      {
        kind: "configurator",
        idempotencyKey: `${baseKey.current}-${hash(text + JSON.stringify(customer) + used.map((a) => a.id + a.size).join())}`,
        startedAt: startedAt.current,
        website: honey,
        customer,
        configurator: { sections, text },
      },
      { artwork: used.map((a) => a.file), preview: previews },
    );
    setBusy(false);
    setResult(res);
    if (res.fieldErrors) setErrors(res.fieldErrors);
    if (res.ok) baseKey.current = newIdempotencyKey();
  };

  const openWhatsApp = () => {
    const link = whatsappLink(buildWhatsAppText(state, artworks, { name: customer.name.trim(), company: customer.company.trim() }));
    if (!link) return;
    window.open(link, "_blank", "noopener,noreferrer");
    setWaOpened(true);
  };

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(buildWhatsAppText(state, artworks, { name: customer.name.trim(), company: customer.company.trim() }));
      setCopied("ok");
    } catch {
      setCopied("fail");
    }
    setTimeout(() => setCopied(null), 3500);
  };

  if (result?.ok) {
    return (
      <div role="status" className="border border-earth bg-carbon-2 p-6 sm:p-8">
        <p className="label text-earth">Enquiry received</p>
        <h3 className="display display-md mt-3">Thank you, {customer.name.split(" ")[0]}.</h3>
        <p className="mt-4 text-bone/80">
          Your configuration was accepted by our enquiry system and sent to the KORVEN team. Keep this reference for any follow-up:
        </p>
        <p className="mt-4 inline-block border border-bone/30 px-4 py-3 font-mono text-lg tracking-widest">{result.reference}</p>
        <p className="mt-4 text-sm text-ash">We&apos;ll reply to {customer.email.trim()} once the brief has been reviewed.</p>
        <button
          type="button"
          className="btn btn-line-bone mt-8"
          onClick={() => {
            setResult(null);
            onReset();
          }}
        >
          <span>Start a new configuration</span>
        </button>
      </div>
    );
  }

  return (
    <div className="space-y-10">
      <div className="grid grid-cols-2 gap-3">
        {(["front", "back"] as const).map((v) => (
          <figure key={v} className="bg-[#2a2a27] p-2">
            <GarmentPreview
              garment={state.garment}
              colour={state.colour}
              view={v}
              elements={state.elements}
              artworks={artworks}
              className="mx-auto h-auto w-full max-w-[220px]"
            />
            <figcaption className="label pb-1 text-center text-ash">{v}</figcaption>
          </figure>
        ))}
      </div>

      <div>
        {sections.map((s) => (
          <section key={s.title} className="border-t border-bone/15 py-5">
            <div className="flex items-center justify-between">
              <h3 className="label text-earth">{s.title}</h3>
              <button
                type="button"
                className="ulink label min-h-10 py-2"
                onClick={() => onEdit(s.title === "Garment" ? "garment" : s.title === "Production" ? "production" : "branding")}
              >
                Edit
              </button>
            </div>
            <dl className="mt-3 space-y-2">
              {s.rows.map(([k, v], i) => (
                <div key={k + i} className="grid gap-x-4 sm:grid-cols-[10rem_1fr]">
                  <dt className="text-sm text-ash">{k}</dt>
                  <dd className="break-words text-sm">{v}</dd>
                </div>
              ))}
            </dl>
          </section>
        ))}
        <p className="border-t border-bone/15 pt-4 text-sm text-ash">
          The preview shows branding placement only — it isn&apos;t a simulation of print, embroidery or fabric. Final artwork sizing, methods and specifications are confirmed with you during development.
          {missingArt > 0 && ` ${missingArt} element${missingArt > 1 ? "s have" : " has"} no artwork assigned yet; you can send it later.`}
        </p>
      </div>

      <form
        id="review-form"
        noValidate
        onSubmit={(e) => {
          e.preventDefault();
          void sendEmail();
        }}
        className="space-y-6 scroll-mt-28"
      >
        <h3 className="display display-sm">Your details</h3>
        <div className="grid gap-6 sm:grid-cols-2">
          <Field id="c-name" label="Full name" required error={errors.name}>
            <input {...inputProps("name")} autoComplete="name" />
          </Field>
          <Field id="c-company" label="Company / brand" required error={errors.company}>
            <input {...inputProps("company")} autoComplete="organization" />
          </Field>
          <Field id="c-email" label="Business email" required error={errors.email}>
            <input {...inputProps("email")} type="email" inputMode="email" autoComplete="email" />
          </Field>
          <Field id="c-country" label="Country" required error={errors.country}>
            <input {...inputProps("country")} autoComplete="country-name" />
          </Field>
          <Field id="c-whatsapp" label="WhatsApp number" error={errors.whatsapp} hint="Include the country code.">
            <input {...inputProps("whatsapp")} type="tel" inputMode="tel" autoComplete="tel" />
          </Field>
        </div>
        {errors.quantity && (
          <p role="alert" className="text-sm text-[#e08a78]">
            {errors.quantity}{" "}
            <button type="button" className="ulink" onClick={() => onEdit("production")}>
              Go to Production
            </button>
          </p>
        )}

        {/* honeypot: hidden from people, attractive to bots */}
        <div aria-hidden="true" className="absolute left-[-9999px] h-0 w-0 overflow-hidden">
          <label>
            Website
            <input tabIndex={-1} autoComplete="off" value={honey} onChange={(e) => setHoney(e.target.value)} />
          </label>
        </div>

        {result && !result.ok && (
          <div role="alert" className="border border-[#b4503f] bg-[#b4503f]/10 p-4 text-sm">
            <p className="font-medium">Your enquiry was not sent.</p>
            <p className="mt-1">{result.error}</p>
            {result.code === "not_configured" && (
              <p className="mt-2 text-ash">You can still copy the summary below and send it to us directly.</p>
            )}
          </div>
        )}

        <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap">
          <button type="submit" className="btn btn-bone" disabled={busy} aria-busy={busy}>
            <span>{busy ? "Sending enquiry…" : "Send enquiry by email"}</span>
            {!busy && <span className="arrow" aria-hidden="true">→</span>}
          </button>
          {wa && (
            <button
              type="button"
              className="btn btn-line-bone"
              onClick={openWhatsApp}
            >
              <span>Open WhatsApp with summary</span>
            </button>
          )}
          <button type="button" className="btn btn-line-bone" onClick={copy}>
            <span>{copied === "ok" ? "Summary copied" : copied === "fail" ? "Copy not available" : "Copy summary"}</span>
          </button>
        </div>
        <p className={cn("text-sm text-ash", !wa && "hidden")}>
          WhatsApp opens in a new tab with your summary pre-filled. Nothing reaches us until you press send there, and artwork files need to be attached in the chat.
        </p>
        {waOpened && (
          <p role="status" className="border border-bone/25 p-3 text-sm">
            WhatsApp was opened with your summary. Review the message and press send inside WhatsApp — we haven&apos;t received anything yet.
          </p>
        )}
        <p aria-live="polite" className="sr-only">
          {copied === "ok" ? "Summary copied to clipboard" : ""}
        </p>
      </form>
    </div>
  );
}
