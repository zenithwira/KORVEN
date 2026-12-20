import Link from "next/link";
import { Wordmark } from "@/components/ui/Wordmark";
import { CONTACT_EMAIL, WHATSAPP_NUMBER, whatsappLink } from "@/lib/site";

const explore = [
  { href: "/products", label: "Products" },
  { href: "/manufacturing", label: "Manufacturing" },
  { href: "/private-label", label: "Private Label" },
  { href: "/configurator", label: "Garment Configurator" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];
const garments = [
  { href: "/products?category=oversized-tshirts", label: "Oversized T-shirts" },
  { href: "/products?category=hoodies", label: "Hoodies" },
  { href: "/products?category=sweatshirts", label: "Sweatshirts" },
  { href: "/products?category=joggers", label: "Joggers" },
  { href: "/products?category=custom-garments", label: "Custom Garments" },
];

export function Footer() {
  const wa = WHATSAPP_NUMBER ? whatsappLink("Hello KORVEN — I'd like to discuss a project.") : null;
  return (
    <footer className="relative overflow-hidden border-t border-bone/10 bg-carbon text-bone">
      <div className="mx-auto max-w-[1600px] px-5 pb-8 pt-16 sm:px-8 lg:px-12 lg:pt-24">
        <div className="grid gap-14 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <p className="display display-md max-w-sm">
              Make your <span className="serif-em text-earth">mark.</span>
            </p>
            <p className="mt-6 max-w-sm text-bone/70">
              Private-label apparel development for brands with a point of view.
            </p>
          </div>

          <nav aria-label="Footer" className="grid grid-cols-2 gap-10 sm:grid-cols-3 lg:col-span-7">
            <div>
              <h2 className="label text-ash">Explore</h2>
              <ul className="mt-5 space-y-3">
                {explore.map((l) => (
                  <li key={l.href}>
                    <Link href={l.href} className="ulink py-1 text-bone/90">
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h2 className="label text-ash">Garments</h2>
              <ul className="mt-5 space-y-3">
                {garments.map((l) => (
                  <li key={l.href}>
                    <Link href={l.href} className="ulink py-1 text-bone/90">
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
            <div className="col-span-2 sm:col-span-1">
              <h2 className="label text-ash">Contact</h2>
              <ul className="mt-5 space-y-3 text-bone/90">
                <li>
                  <Link href="/contact" className="ulink py-1">
                    Project enquiry form
                  </Link>
                </li>
                {CONTACT_EMAIL && (
                  <li>
                    <a href={`mailto:${CONTACT_EMAIL}`} className="ulink break-all py-1">
                      {CONTACT_EMAIL}
                    </a>
                  </li>
                )}
                {wa && (
                  <li>
                    <a href={wa} target="_blank" rel="noopener noreferrer" className="ulink py-1">
                      WhatsApp
                    </a>
                  </li>
                )}
              </ul>
              {!CONTACT_EMAIL && !wa && (
                <p className="mt-4 text-sm text-bone/60">Direct email and phone details are shared once an enquiry begins.</p>
              )}
            </div>
          </nav>
        </div>

        <div className="mt-16 text-bone/90 lg:mt-24">
          <Wordmark className="w-full" />
        </div>

        <div className="mt-8 flex flex-col gap-4 border-t border-bone/10 pt-6 text-sm text-bone/60 sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} KORVEN. All rights reserved.</p>
          <p className="text-bone/70">Made by <a href="https://wira-cyan.vercel.app/" target="_blank" rel="noopener noreferrer" className="ulink text-bone">WIRA</a>.</p>
          <ul className="flex flex-wrap gap-x-6 gap-y-2">
            <li>
              <Link href="/privacy" className="ulink py-1">
                Privacy Policy
              </Link>
            </li>
            <li>
              <Link href="/terms" className="ulink py-1">
                Terms &amp; Conditions
              </Link>
            </li>
          </ul>
        </div>
      </div>
    </footer>
  );
}
