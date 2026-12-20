/**
 * Global site configuration. Business contact details are never hard-coded:
 * they only appear when configured through environment variables.
 */
export const SITE = {
  name: "KORVEN",
  tagline: "MAKE YOUR MARK.",
  description:
    "KORVEN develops private-label streetwear: heavyweight tees, hoodies, sweatshirts and joggers built around fabric, fit and construction.",
  url: (process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000").replace(/\/$/, ""),
};

export const NAV = [
  { href: "/", label: "Home" },
  { href: "/products", label: "Products" },
  { href: "/manufacturing", label: "Manufacturing" },
  { href: "/private-label", label: "Private Label" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
] as const;

function cleanWhatsApp(raw?: string): string | null {
  if (!raw) return null;
  const digits = raw.replace(/[^\d]/g, "");
  // E.164 numbers are 8–15 digits. Anything else is treated as "not configured".
  return /^[1-9]\d{7,14}$/.test(digits) ? digits : null;
}

/** Digits-only international WhatsApp number, or null when not configured/valid. */
export const WHATSAPP_NUMBER = cleanWhatsApp(process.env.NEXT_PUBLIC_WHATSAPP_NUMBER);

/** Public business email — only displayed when the owner configures it. */
export const CONTACT_EMAIL = (() => {
  const v = process.env.NEXT_PUBLIC_CONTACT_EMAIL?.trim();
  return v && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v) ? v : null;
})();

export function whatsappLink(text: string): string | null {
  if (!WHATSAPP_NUMBER) return null;
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`;
}
