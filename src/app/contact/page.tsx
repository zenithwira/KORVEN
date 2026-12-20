import type { Metadata } from "next";
import Link from "next/link";
import { ContactForm } from "@/components/forms/ContactForm";
import { Reveal } from "@/components/ui/Reveal";
import { LinkButton } from "@/components/ui/Button";
import { getProduct } from "@/lib/cms";
import { CONTACT_EMAIL, WHATSAPP_NUMBER, whatsappLink } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact",
  description: "Start a conversation with KORVEN. Tell us what you're looking to develop and we'll review your brief.",
  alternates: { canonical: "/contact" },
};

export default async function ContactPage({ searchParams }: { searchParams: Promise<{ product?: string; category?: string }> }) {
  const { product, category } = await searchParams;
  const p = product ? await getProduct(product) : undefined;
  const wa = WHATSAPP_NUMBER ? whatsappLink("Hello KORVEN — I'd like to discuss a project.") : null;

  return (
    <>
      <section className="bg-carbon pt-32 lg:pt-44">
        <div className="mx-auto max-w-[1600px] px-5 sm:px-8 lg:px-12">
          <h1 className="display display-xl !text-[clamp(1.8rem,8.4vw,8.5rem)]">
            <span className="line" style={{ ["--d" as string]: "0.1s" }}>
              <span>Start a</span>
            </span>
            <span className="line" style={{ ["--d" as string]: "0.22s" }}>
              <span>
                conversation<span className="text-earth">.</span>
              </span>
            </span>
          </h1>
          <p className="enter mt-8 max-w-md pb-16 text-lg text-bone/80 lg:pb-24" style={{ ["--d" as string]: "0.6s" }}>
            Tell us what you&apos;re looking to develop.
          </p>
        </div>
      </section>

      <section className="bg-carbon">
        <div className="mx-auto grid max-w-[1600px] lg:grid-cols-12">
          <aside className="px-5 pb-16 sm:px-8 lg:col-span-4 lg:px-12 lg:pb-32">
            <Reveal>
              <h2 className="display display-sm">What helps us help you</h2>
              <ul className="mt-6 border-t border-bone/20">
                {[
                  "The garments you have in mind",
                  "An estimate of quantity",
                  "Sketches, references or artwork",
                  "Fabric and fit preferences",
                  "Branding: labels, prints, embroidery",
                  "Any timing that matters",
                ].map((x) => (
                  <li key={x} className="border-b border-bone/20 py-3 text-bone/85">
                    {x}
                  </li>
                ))}
              </ul>
            </Reveal>

            <Reveal delay={0.1} className="mt-12">
              <h2 className="display display-sm">Prefer to show us?</h2>
              <p className="mt-3 text-bone/70">Build a garment in the configurator and send it as a complete brief.</p>
              <LinkButton href="/configurator" variant="line-bone" className="mt-5">
                Open the configurator
              </LinkButton>
            </Reveal>

            {(wa || CONTACT_EMAIL) && (
              <Reveal delay={0.15} className="mt-12">
                <h2 className="display display-sm">Direct contact</h2>
                <ul className="mt-4 space-y-3">
                  {wa && (
                    <li>
                      <a href={wa} target="_blank" rel="noopener noreferrer" className="ulink py-1">
                        Message on WhatsApp ↗
                      </a>
                    </li>
                  )}
                  {CONTACT_EMAIL && (
                    <li>
                      <a href={`mailto:${CONTACT_EMAIL}`} className="ulink break-all py-1">
                        {CONTACT_EMAIL}
                      </a>
                    </li>
                  )}
                </ul>
              </Reveal>
            )}

            <p className="mt-12 text-sm text-ash">
              Your details are used only to respond to your enquiry. See our{" "}
              <Link href="/privacy" className="underline underline-offset-4">
                Privacy Policy
              </Link>
              .
            </p>
            <p className="mt-8 border-t border-bone/15 pt-5 text-xs text-ash">
              Website made by <a href="https://wira-cyan.vercel.app/" target="_blank" rel="noopener noreferrer" className="ulink text-bone">WIRA</a>.
            </p>
          </aside>

          <div className="bg-bone px-5 py-12 text-carbon sm:px-10 lg:col-span-8 lg:px-16 lg:py-20">
            <ContactForm initialCategory={category} product={p ? { slug: p.slug, name: p.name } : undefined} />
          </div>
        </div>
      </section>
    </>
  );
}
