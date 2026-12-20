# KORVEN — setup & integrations

The site renders fully without any configuration. Three integrations need credentials to go live.
Copy `.env.example` to `.env.local` (or set the same variables in Vercel → Project Settings → Environment Variables).

## 1. Enquiry email (contact form + configurator) — required for live enquiries

Enquiries are posted to `src/app/api/enquiry/route.ts`, validated server-side and delivered through the
[Resend](https://resend.com) HTTP API. No keys are ever sent to the browser.

| Variable | Purpose |
| --- | --- |
| `RESEND_API_KEY` | Resend API key |
| `ENQUIRY_TO_EMAIL` | Inbox that receives enquiries (comma-separate for several) |
| `ENQUIRY_FROM_EMAIL` | Verified sender, e.g. `KORVEN Enquiries <enquiries@your-domain.com>` |

**Behaviour without configuration:** the API replies `503 not_configured`, and the UI tells the visitor
that nothing was sent (and offers "Copy summary"). A success state and a reference number
(`KRV-YYYYMMDD-XXXXXX`) appear *only* after Resend accepts the message.

Safeguards: honeypot field, minimum-fill-time check, per-IP rate limit, duplicate-submission protection
(idempotency key), magic-byte file sniffing, SVG screening, size limits.
The in-memory rate limiter is per server instance — for stricter protection add Vercel WAF / Turnstile.

Upload limits default to 2 MB per file and 4 MB combined (Vercel functions accept ~4.5 MB bodies).
Change with `NEXT_PUBLIC_MAX_UPLOAD_MB` and `NEXT_PUBLIC_MAX_TOTAL_UPLOAD_MB`.

## 2. WhatsApp (optional)

Set `NEXT_PUBLIC_WHATSAPP_NUMBER` (international format, e.g. `447000000000`). Only then do the
WhatsApp buttons appear (configurator review, contact page, footer). The configurator opens
`wa.me` with the summary pre-filled; the visitor must press send, and the UI says so — it never claims
delivery. Artwork files cannot be pre-attached to WhatsApp and must be added in the chat.

Optionally set `NEXT_PUBLIC_CONTACT_EMAIL` to show a public email address.

## 3. Sanity CMS (optional)

Without credentials the catalogue uses the dataset in `src/data/products.ts`.

1. Create a Sanity project (free plan is sufficient) and a Studio (`npm create sanity@latest`).
2. Add `sanity/product.ts` from this repo to the Studio's `schemaTypes` and register it.
3. Publish products (name, slug, category, description, photographs, fabric, fit, construction, customisation).
4. Set `NEXT_PUBLIC_SANITY_PROJECT_ID` and `NEXT_PUBLIC_SANITY_DATASET` (and `SANITY_API_TOKEN` for a private dataset).
5. Add the site URL to the project's CORS origins if you later query from the browser (not required — queries run on the server).

Content is read through Sanity's HTTP query API (`src/lib/cms.ts`) and revalidated every 60 seconds.
Missing fields fall back to category defaults. If Sanity is unreachable the built-in catalogue is used.

## Configurator notes

* State is intentionally temporary (browser memory only). No accounts, no saved designs.
* Preview = layered 2D SVG garments (colour is applied to the garment shape; fabric does not change the preview).
* Uploaded artwork never leaves the browser until an enquiry is sent. SVGs containing scripts, event handlers,
  external references or embedded HTML are rejected, and SVG is only ever rendered as an image.
