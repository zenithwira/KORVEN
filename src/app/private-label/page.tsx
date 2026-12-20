import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { GarmentPreview } from "@/components/configurator/GarmentPreview";
import { GARMENTS, GARMENT_ORDER } from "@/components/configurator/data";
import { BrandingShowcase } from "@/components/private-label/BrandingShowcase";
import { LinkButton, TextLink } from "@/components/ui/Button";
import { Photo } from "@/components/ui/Photo";
import { Reveal } from "@/components/ui/Reveal";

export const metadata: Metadata = {
  title: "Private Label",
  description:
    "Develop your own apparel collection. KORVEN private-label development covers garments, fabrics, branding, labels and packaging for independent labels, start-ups, retailers and established brands.",
  alternates: { canonical: "/private-label" },
};

const fabrics = [
  { name: "Cotton jersey", text: "Dense, smooth and structured. The classic base for boxy tees.", traits: ["Clean print surface", "Holds its shape"], image: "/images/fabric-cotton.jpg", alt: "Macro view of knitted grey cotton", ratio: "3 / 4" },
  { name: "French terry", text: "Flat face, looped back. A balanced weight for sweatshirts, hoodies and joggers.", traits: ["Soft looped interior", "Year-round weight"], image: "/images/fabric-black.jpg", alt: "Black textile with soft folds", ratio: "4 / 5" },
  { name: "Fleece", text: "Brushed interior with a heavier hand, built for statement outerwear layers.", traits: ["Brushed interior", "Substantial drape"], image: "/images/fabric-fleece.jpg", alt: "Brushed grey fleece fabric", ratio: "3 / 4" },
];

const journey = [
  ["Brief", "Share sketches, references or a configurator brief. We review it and come back with questions and options."],
  ["Development", "Fabric, fit and branding are defined into a garment specification you can sign off."],
  ["Sampling", "Samples are made and reviewed. Fit, finish and branding are refined round by round."],
  ["Approval", "You approve the final sample, size range and packaging. Production details are confirmed in writing."],
  ["Production", "Garments are made to the approved specification, inspected, labelled and packed."],
];

const faqs = [
  ["Do I need a tech pack to start?", "No. You can begin with sketches, reference garments or a brief built in the configurator. We help turn them into a specification."],
  ["Can I use my own fabric or reference swatch?", "Yes. Custom fabric requests are reviewed against your brief — send a swatch or specification and we'll confirm what's practical."],
  ["What artwork formats should I supply?", "Vector files (SVG, AI, PDF) are ideal. The configurator accepts PNG, JPG and SVG so you can show placement and scale."],
  ["Are there minimum quantities?", "Quantities are discussed per project. Tell us your estimate and the garments involved, and we'll confirm what works for the brief."],
  ["How long does development take?", "It depends on garment complexity, sampling rounds and branding. We confirm a timeline once we've reviewed your brief."],
  ["Can you supply labels and packaging?", "Yes. Woven and printed labels, hang tags and packaging can all be developed alongside the garments."],
  ["Who owns the designs?", "Your artwork, brand assets and designs remain yours. Our Terms describe how information shared with us is handled."],
];

export default function PrivateLabelPage() {
  return (
    <>
      {/* Hero */}
      <section className="relative isolate overflow-hidden bg-carbon">
        <Image src="/images/hoodie-urban.jpg" alt="Person in a black hoodie beside a graffiti covered wall" fill priority sizes="100vw" className="photo -z-10 object-cover" style={{ objectPosition: "50% 35%" }} />
        <div className="absolute inset-0 -z-10 bg-gradient-to-r from-carbon via-carbon/75 to-carbon/20" />
        <div className="absolute inset-0 -z-10 bg-gradient-to-t from-carbon/80 to-transparent" />
        <div className="mx-auto flex min-h-[90svh] max-w-[1600px] flex-col justify-end px-5 pb-14 pt-40 sm:px-8 lg:px-12 lg:pb-24">
          <h1 className="display display-xl !text-[clamp(2.7rem,9vw,8.5rem)]">
            <span className="line" style={{ ["--d" as string]: "0.1s" }}>
              <span>Your brand.</span>
            </span>
            <span className="line" style={{ ["--d" as string]: "0.22s" }}>
              <span>
                Your <span className="serif-em text-earth">collection.</span>
              </span>
            </span>
          </h1>
          <div className="enter mt-10 flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between" style={{ ["--d" as string]: "0.7s" }}>
            <p className="max-w-lg text-lg text-bone/85">Private-label apparel development for independent labels, start-ups, retailers and established brands.</p>
            <div className="flex flex-col gap-3 sm:flex-row">
              <LinkButton href="/contact" variant="bone">
                Start a project
              </LinkButton>
              <LinkButton href="/configurator" variant="line-bone">
                Build a garment brief
              </LinkButton>
            </div>
          </div>
        </div>
      </section>

      {/* Introduction */}
      <section className="bg-bone text-carbon">
        <div className="mx-auto max-w-[1600px] px-5 py-24 sm:px-8 lg:px-12 lg:py-36">
          <Reveal>
            <h2 className="display display-lg max-w-4xl">
              You bring the point of view. We build the <span className="serif-em text-earth-deep">garments.</span>
            </h2>
          </Reveal>
          <div className="mt-16 grid gap-px border-y border-carbon/25 bg-carbon/25 md:grid-cols-3">
            {[
              ["The brand stays yours", "Your name, your labels, your packaging. Garments are developed to carry your identity — not ours."],
              ["Development, not just production", "Fabric, pattern, fit and construction are worked through with you in sampling before anything is made at scale."],
              ["Branding built in", "Labels, prints and embroidery are planned alongside the garment so every detail is consistent."],
            ].map(([t, d], i) => (
              <Reveal key={t} delay={i * 0.08} className="bg-bone py-8 md:px-8 md:first:pl-0 md:last:pr-0">
                <h3 className="display display-sm">{t}</h3>
                <p className="mt-3 text-stone">{d}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Garment possibilities */}
      <section className="bg-carbon">
        <div className="mx-auto max-w-[1600px] px-5 py-24 sm:px-8 lg:px-12 lg:py-36">
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <Reveal>
              <h2 className="display display-lg">Start with a silhouette.</h2>
            </Reveal>
            <TextLink href="/products">Browse the catalogue</TextLink>
          </div>
          <ul className="mt-14 grid gap-px bg-bone/15 sm:grid-cols-2 lg:grid-cols-4">
            {GARMENT_ORDER.map((id) => (
              <li key={id} className="bg-carbon">
                <Link href={`/configurator?garment=${id}`} className="group block p-4 lg:p-6">
                  <span className="hairlines-dark flex aspect-[4/5] items-center justify-center bg-[#2a2a27] p-6">
                    <GarmentPreview garment={id} colour={id === "joggers" ? "charcoal" : id === "tshirt" ? "bone" : id === "hoodie" ? "black" : "sand"} view="front" className="h-full w-auto transition-transform duration-700 ease-out group-hover:scale-105" />
                  </span>
                  <span className="mt-5 flex items-start justify-between gap-3">
                    <span>
                      <span className="display display-sm block">{GARMENTS[id].name}</span>
                      <span className="mt-1 block text-sm text-bone/65">{GARMENTS[id].blurb}</span>
                    </span>
                    <span aria-hidden="true" className="transition-transform duration-500 group-hover:translate-x-1.5">
                      →
                    </span>
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Fabrics */}
      <section className="bg-bone-2 text-carbon">
        <div className="mx-auto max-w-[1600px] px-5 py-24 sm:px-8 lg:px-12 lg:py-36">
          <div className="grid gap-8 lg:grid-cols-12">
            <Reveal className="lg:col-span-7">
              <h2 className="display display-lg">
                Material is <span className="serif-em text-earth-deep">the message.</span>
              </h2>
            </Reveal>
            <Reveal delay={0.1} className="lg:col-span-4 lg:col-start-9 lg:self-end">
              <p className="text-stone">Three starting points, plus custom fabrics reviewed against your brief. Final fabrics and weights are confirmed in sampling.</p>
            </Reveal>
          </div>
          <div className="mt-16 grid items-start gap-10 md:grid-cols-3">
            {fabrics.map((f, i) => (
              <div key={f.name} className={i === 1 ? "md:mt-20" : ""}>
                <Photo src={f.image} alt={f.alt} ratio={f.ratio} delay={i * 0.1} sizes="(min-width: 768px) 30vw, 100vw" />
                <h3 className="display display-sm mt-5">{f.name}</h3>
                <p className="mt-2 text-stone">{f.text}</p>
                <ul className="mt-4 flex flex-wrap gap-2">
                  {f.traits.map((t) => (
                    <li key={t} className="label border border-carbon/30 px-2.5 py-1">
                      {t}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Branding showcase */}
      <section className="bg-carbon">
        <div className="mx-auto max-w-[1600px] px-5 py-24 sm:px-8 lg:px-12 lg:py-36">
          <Reveal>
            <h2 className="display display-lg max-w-3xl">
              Where your mark <span className="serif-em text-earth">lives.</span>
            </h2>
            <p className="mt-6 max-w-xl text-lg text-bone/75">Explore the branding elements available on a garment — and how placement changes the way a piece reads.</p>
          </Reveal>
          <div className="mt-14">
            <BrandingShowcase />
          </div>
        </div>
      </section>

      {/* Journey */}
      <section className="bg-bone text-carbon">
        <div className="mx-auto max-w-[1600px] px-5 py-24 sm:px-8 lg:px-12 lg:py-36">
          <Reveal>
            <h2 className="display display-lg">The development journey.</h2>
          </Reveal>
          <ol className="mt-14 border-t border-carbon/30">
            {journey.map(([t, d], i) => (
              <Reveal as="li" key={t} delay={0.04} className="relative grid gap-3 border-b border-carbon/30 py-8 md:grid-cols-12 md:gap-8 md:py-10">
                <span className="grow-x absolute inset-x-0 top-0 h-px bg-carbon" aria-hidden="true" />
                <span className="font-mono text-sm text-earth-deep md:col-span-1">{String(i + 1).padStart(2, "0")}</span>
                <h3 className="display display-md md:col-span-5">{t}</h3>
                <p className="max-w-xl text-stone md:col-span-6">{d}</p>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      {/* Labels & packaging */}
      <section className="bg-carbon">
        <div className="mx-auto grid max-w-[1600px] items-center gap-14 px-5 py-24 sm:px-8 lg:grid-cols-12 lg:px-12 lg:py-36">
          <div className="grid grid-cols-5 gap-3 lg:col-span-6">
            <Photo src="/images/pack-2.jpg" alt="Folded garment inside a cardboard shipping box" ratio="4 / 5" className="col-span-3" sizes="(min-width: 1024px) 28vw, 60vw" />
            <Photo src="/images/label-2.jpg" alt="Blank label sewn into a denim collar" ratio="3 / 5" className="col-span-2 mt-12" delay={0.15} sizes="(min-width: 1024px) 20vw, 40vw" />
          </div>
          <Reveal className="lg:col-span-5 lg:col-start-8">
            <h2 className="display display-lg !text-[clamp(2rem,4.8vw,4.4rem)]">Labels &amp; packaging.</h2>
            <p className="mt-6 text-lg text-bone/75">The parts of a garment a customer handles first. We develop them with the same care as the garment itself.</p>
            <ul className="mt-8 border-t border-bone/20">
              {["Woven and printed neck labels", "Hem and waistband labels", "Care and size labelling", "Hang tags and trims", "Folding, tissue, boxes and mailers"].map((x) => (
                <li key={x} className="border-b border-bone/20 py-3.5">
                  {x}
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </section>

      {/* Configurator link */}
      <section className="bg-bone-2 text-carbon">
        <div className="mx-auto flex max-w-[1600px] flex-col gap-8 px-5 py-20 sm:px-8 lg:flex-row lg:items-center lg:justify-between lg:px-12 lg:py-28">
          <div className="max-w-2xl">
            <h2 className="display display-lg !text-[clamp(2rem,4.8vw,4.4rem)]">Show us what you mean.</h2>
            <p className="mt-5 text-stone">Build a garment in the configurator — colour, fabric, branding placement and artwork — and send it as a complete brief.</p>
          </div>
          <LinkButton href="/configurator" variant="carbon">
            Configure your garment
          </LinkButton>
        </div>
      </section>

      {/* FAQ */}
      <section className="bg-carbon">
        <div className="mx-auto grid max-w-[1600px] gap-12 px-5 py-24 sm:px-8 lg:grid-cols-12 lg:px-12 lg:py-36">
          <Reveal className="min-w-0 lg:col-span-4">
  <h2 className="display display-lg !text-[clamp(2rem,3.2vw,3rem)] max-w-[11ch]">
    Frequently asked questions.
  </h2>
</Reveal>
<div className="min-w-0 border-t border-bone/20 lg:col-span-8">
            {faqs.map(([q, a]) => (
              <details key={q} className="group border-b border-bone/20">
                <summary className="flex min-h-16 cursor-pointer items-center justify-between gap-6 py-5 text-lg font-medium">
                  {q}
                  <span aria-hidden="true" className="plus text-2xl transition-transform duration-300">
                    +
                  </span>
                </summary>
                <p className="max-w-2xl pb-6 text-bone/75">{a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-bone text-carbon">
        <div className="mx-auto max-w-[1600px] px-5 py-24 text-center sm:px-8 lg:px-12 lg:py-36">
          <Reveal>
            <h2 className="display display-lg mx-auto max-w-4xl">
              Ready to build your <span className="serif-em text-earth-deep">collection?</span>
            </h2>
            <div className="mt-10 flex flex-col justify-center gap-3 sm:flex-row">
              <LinkButton href="/contact" variant="carbon">
                Start a project
              </LinkButton>
              <LinkButton href="/products" variant="line-carbon">
                Explore garments
              </LinkButton>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
