import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import { LinkButton, TextLink } from "@/components/ui/Button";
import { Photo } from "@/components/ui/Photo";
import { Reveal } from "@/components/ui/Reveal";
import { CapabilityExplorer, type Capability } from "@/components/home/CapabilityExplorer";
import { ConfiguratorTeaser } from "@/components/home/ConfiguratorTeaser";
import { getProducts } from "@/lib/cms";
import { PRODUCTS } from "@/data/products";

export const metadata: Metadata = {
  title: { absolute: "KORVEN — Private-label streetwear development" },
  description:
    "Apparel development for brands with a point of view. Heavyweight tees, hoodies, sweatshirts and joggers developed from fabric to finish.",
  alternates: { canonical: "/" },
};

const capabilities: Capability[] = [
  { name: "Garment development", text: "Briefs, references and tech packs become a clear garment specification.", tags: ["Brief review", "Tech pack support", "Block selection"], image: "/images/pattern-1.jpg", alt: "Pattern pieces and tools on a dark worktable" },
  { name: "Fabric selection", text: "Weight, composition and hand-feel chosen against how the garment should wear.", tags: ["Cotton jersey", "French terry", "Fleece", "Custom"], image: "/images/fabric-fleece.jpg", alt: "Soft grey fleece fabric" },
  { name: "Pattern & sampling", text: "Patterns are cut and samples reviewed until the silhouette sits exactly right.", tags: ["Pattern cutting", "Fit samples", "Grading"], image: "/images/pattern-2.jpg", alt: "Hands cutting black fabric along a drawn line" },
  { name: "Cutting & stitching", text: "Panels cut and assembled with seam types matched to the fabric.", tags: ["Seam selection", "Reinforcement", "Coverstitch"], image: "/images/stitch-1.jpg", alt: "Sewing machine presser foot stitching fabric", position: "50% 60%" },
  { name: "Printing & embroidery", text: "Screen print and embroidery applied precisely where your brand needs to be seen.", tags: ["Screen print", "Embroidery", "Labels"], image: "/images/print-1.jpg", alt: "Screen printing frame being worked by hand" },
  { name: "Finishing & packaging", text: "Pressing, inspection, folding and packing to your presentation brief.", tags: ["Inspection", "Labelling", "Custom packaging"], image: "/images/pack-1.jpg", alt: "Folded sweatshirt packed in a cardboard box with paper" },
];

const journey = [
  ["Design & Development", "Concept, references and garment requirements."],
  ["Fabric Selection", "Materials, weights and handle."],
  ["Pattern & Sampling", "Patterns, fit and sample review."],
  ["Cutting & Stitching", "Panels cut and garments assembled."],
  ["Printing & Embroidery", "Branding and graphics applied."],
  ["Quality Inspection", "Details and finishing reviewed."],
  ["Finishing & Packaging", "Final presentation and packing."],
];

const featuredSlugs = [
  ["heavyweight-boxy-tee", "Oversized T-shirts", "lg:mt-0"],
  ["heavyweight-pullover-hoodie", "Hoodies", "lg:mt-16"],
  ["french-terry-crewneck", "Sweatshirts", "lg:mt-6"],
  ["wide-leg-jogger", "Joggers", "lg:mt-24"],
] as const;

export default async function HomePage() {
  const all = await getProducts();
  const featured = featuredSlugs.map(([slug, label, offset]) => ({
    p: all.find((x) => x.slug === slug) ?? PRODUCTS.find((x) => x.slug === slug)!,
    label,
    offset,
  }));

  return (
    <>
      {/* 01 — Hero */}
      <section className="relative isolate min-h-[100svh] overflow-hidden bg-carbon">
        <div className="hero-image absolute inset-0 lg:left-auto lg:w-[60%]">
          <Image
            src="/images/hero.jpg"
            alt="Model in an oversized hoodie against raw concrete architecture"
            fill
            priority
            sizes="(min-width: 1024px) 60vw, 100vw"
            className="photo object-cover"
            style={{ objectPosition: "50% 22%" }}
          />
          <div className="absolute inset-0 bg-carbon/30" />
          <div className="absolute inset-0 bg-gradient-to-t from-carbon via-carbon/40 to-carbon/30 lg:bg-gradient-to-r lg:from-carbon lg:via-carbon/10 lg:to-transparent" />
          <div className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-carbon/90 to-transparent" />
          <div className="absolute inset-x-0 top-0 h-40 bg-gradient-to-b from-carbon/80 to-transparent" />
        </div>

        <div className="relative z-10 mx-auto flex min-h-[100svh] max-w-[1600px] flex-col justify-end px-5 pb-12 pt-32 sm:px-8 lg:px-12 lg:pb-16">
          <h1 className="display display-xl text-bone">
            <span className="line" style={{ ["--d" as string]: "0.15s" }}>
              <span>Make</span>
            </span>
            <span className="line" style={{ ["--d" as string]: "0.28s" }}>
              <span>your</span>
            </span>
            <span className="line" style={{ ["--d" as string]: "0.41s" }}>
              <span>
                mark<span className="text-earth">.</span>
              </span>
            </span>
          </h1>
          <div className="mt-8 flex flex-col gap-8 lg:mt-12 lg:flex-row lg:items-end lg:justify-between">
            <p className="enter max-w-sm text-lg text-bone/85" style={{ ["--d" as string]: "0.8s" }}>
              Apparel development for brands with a point of view.
            </p>
            <div className="enter flex flex-col gap-3 sm:flex-row" style={{ ["--d" as string]: "0.95s" }}>
              <LinkButton href="/manufacturing" variant="bone">
                Explore capabilities
              </LinkButton>
              <LinkButton href="/contact" variant="line-bone">
                Start a project
              </LinkButton>
            </div>
          </div>
        </div>
      </section>

      {/* 02 — Introduction */}
      <section className="relative overflow-hidden bg-bone text-carbon">
        <div className="hairlines absolute inset-0" aria-hidden="true" />
        <div className="relative mx-auto grid max-w-[1600px] gap-16 px-5 py-24 sm:px-8 lg:grid-cols-12 lg:gap-12 lg:px-12 lg:py-40">
          <div className="lg:col-span-7 lg:pr-12">
            <Reveal>
              <h2 className="display display-lg">
                Apparel built from the <span className="serif-em text-earth-deep">fabric</span> up.
              </h2>
            </Reveal>
            <div className="mt-10 grid gap-10 md:grid-cols-2">
              <Reveal delay={0.1} className="prose-k text-lg text-stone">
                <p>KORVEN helps independent labels and established brands turn a point of view into a finished collection — heavyweight basics, considered silhouettes and details that hold up.</p>
              </Reveal>
              <Reveal delay={0.2} className="prose-k text-stone">
                <p>We begin with material and construction, not trend. Every garment is developed against your references, refined through sampling, and finished with the branding that makes it yours.</p>
              </Reveal>
            </div>
            <Reveal delay={0.25} className="mt-12 border-t border-carbon/25">
              {[
                ["Fabric first", "Weight, hand-feel and drape decide the pattern."],
                ["Fit through sampling", "Silhouettes refined round by round."],
                ["Branding built in", "Labels, prints and embroidery planned from day one."],
              ].map(([t, d]) => (
                <div key={t} className="grid gap-1 border-b border-carbon/25 py-5 sm:grid-cols-[14rem_1fr]">
                  <p className="display display-sm">{t}</p>
                  <p className="text-stone">{d}</p>
                </div>
              ))}
            </Reveal>
            <div className="mt-8">
              <TextLink href="/about">About KORVEN</TextLink>
            </div>
          </div>

          <div className="relative lg:col-span-5">
            <Photo src="/images/hoodie-editorial.jpg" alt="Black and white portrait of a woman in an oversized black hoodie and sunglasses" ratio="4 / 5" sizes="(min-width: 1024px) 38vw, 100vw" position="50% 25%" />
            <Photo
              src="/images/stitch-1.jpg"
              alt="Presser foot stitching fabric under warm light"
              ratio="1 / 1"
              sizes="(min-width: 1024px) 18vw, 45vw"
              delay={0.25}
              className="absolute -bottom-10 -left-2 w-[46%] border-4 border-bone sm:-left-8 lg:-left-16 lg:w-[44%]"
            />
          </div>
        </div>
      </section>

      {/* 03 — Featured garments */}
      <section className="bg-carbon">
        <div className="mx-auto max-w-[1600px] px-5 py-24 sm:px-8 lg:px-12 lg:py-36">
          <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
            <Reveal>
              <h2 className="display display-lg max-w-3xl">
                Four silhouettes. <br className="hidden sm:block" />
                Every detail <span className="serif-em text-earth">yours.</span>
              </h2>
            </Reveal>
            <TextLink href="/products" className="self-start lg:self-auto">
              View the full catalogue
            </TextLink>
          </div>

          <ul className="mt-16 grid gap-x-6 gap-y-14 sm:grid-cols-2 lg:grid-cols-4">
            {featured.map(({ p, label, offset }, i) => (
              <li key={p.slug} className={offset}>
                <Reveal delay={i * 0.08}>
                  <Link href={`/products/${p.slug}`} className="photo-hover group block">
                    <Photo src={p.images[0].src} alt={p.images[0].alt} ratio="3 / 4" position={p.images[0].position} raw={p.images[0].raw} reveal={false} sizes="(min-width: 1024px) 24vw, (min-width: 640px) 48vw, 100vw" />
                    <div className="mt-5 flex items-start justify-between gap-4">
                      <div>
                        <p className="label text-ash">{label}</p>
                        <h3 className="display display-sm mt-2">{p.name}</h3>
                      </div>
                      <span aria-hidden="true" className="mt-1 text-xl transition-transform duration-500 group-hover:translate-x-1.5">
                        →
                      </span>
                    </div>
                    <p className="mt-2 max-w-xs text-sm text-bone/65">{p.summary}</p>
                  </Link>
                </Reveal>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* 04 — Manufacturing capabilities */}
      <section className="relative bg-bone-2 text-carbon">
        <div className="mx-auto max-w-[1600px] px-5 py-24 sm:px-8 lg:px-12 lg:py-36">
          <div className="mb-14 grid gap-6 lg:mb-20 lg:grid-cols-12">
            <Reveal className="lg:col-span-8">
              <h2 className="display display-lg">
                Built around the <span className="serif-em text-earth-deep">details.</span>
              </h2>
            </Reveal>
            <Reveal delay={0.1} className="lg:col-span-4 lg:self-end">
              <p className="text-stone">Six stages, one continuous conversation — from the first reference to the folded piece.</p>
              <TextLink href="/manufacturing" className="mt-4">
                Explore manufacturing
              </TextLink>
            </Reveal>
          </div>
          <CapabilityExplorer items={capabilities} />
        </div>
      </section>

      {/* 05 — Private label */}
      <section className="relative isolate overflow-hidden bg-carbon">
        <Image src="/images/joggers-4.jpg" alt="Woman in dark jacket and joggers beneath a modern steel structure at dusk" fill sizes="100vw" className="photo -z-10 object-cover" style={{ objectPosition: "50% 45%" }} />
        <div className="absolute inset-0 -z-10 bg-gradient-to-r from-carbon via-carbon/85 to-carbon/30" />
        <div className="mx-auto max-w-[1600px] px-5 py-28 sm:px-8 lg:px-12 lg:py-48">
          <Reveal className="max-w-3xl">
            <h2 className="display display-lg">
              Your name on <br />
              every piece<span className="text-earth">.</span>
            </h2>
            <p className="mt-8 max-w-xl text-lg text-bone/80">
              Private-label development for independent labels, start-ups and established brands. Bring a sketch, a reference or a full tech pack — we build the collection around it, labels and packaging included.
            </p>
          </Reveal>
          <Reveal delay={0.15} className="mt-12 grid max-w-3xl grid-cols-2 gap-px bg-bone/20 sm:grid-cols-3">
            {["Neck labels", "Hem labels", "Woven labels", "Embroidery", "Screen printing", "Packaging"].map((t) => (
              <p key={t} className="bg-carbon/80 px-4 py-4 text-sm backdrop-blur-sm">
                {t}
              </p>
            ))}
          </Reveal>
          <div className="mt-12 flex flex-col gap-3 sm:flex-row">
            <LinkButton href="/private-label" variant="bone">
              Private label development
            </LinkButton>
            <LinkButton href="/contact" variant="line-bone">
              Start a project
            </LinkButton>
          </div>
        </div>
      </section>

      {/* 06 — Configurator */}
      <section className="bg-carbon py-20 lg:py-32" aria-label="Garment configurator">
        <div className="mx-auto max-w-[1600px] px-5 sm:px-8 lg:px-12">
          <Reveal variant="fade">
            <ConfiguratorTeaser />
          </Reveal>
        </div>
      </section>

      {/* 07 — Production journey */}
      <section className="relative overflow-hidden bg-bone text-carbon">
        <div className="mx-auto max-w-[1600px] px-5 py-24 sm:px-8 lg:px-12 lg:py-36">
          <div className="grid gap-10 lg:grid-cols-12">
            <Reveal className="lg:col-span-7">
              <h2 className="display display-lg">
                From brief <br />
                to <span className="serif-em text-earth-deep">box.</span>
              </h2>
            </Reveal>
            <Photo src="/images/stitch-3.jpg" alt="Hands guiding pink fabric through a sewing machine" ratio="16 / 10" sizes="(min-width: 1024px) 34vw, 100vw" className="lg:col-span-5" />
          </div>

          <Reveal className="relative mt-20">
            <span aria-hidden="true" className="grow-x absolute left-0 right-0 top-[7px] hidden h-px bg-carbon/50 lg:block" />
            <span aria-hidden="true" className="grow-y absolute bottom-2 left-[7px] top-2 w-px bg-carbon/50 lg:hidden" />
            <ol className="grid gap-9 lg:grid-cols-7 lg:gap-5">
              {journey.map(([name, text], i) => (
                <li key={name} className="relative min-w-0 pl-9 lg:pl-0 lg:pt-12">
                  <span aria-hidden="true" className="absolute left-0 top-1 h-[15px] w-[15px] rotate-45 border border-carbon bg-bone lg:top-0" />
                  <span aria-hidden="true" className={`absolute left-[3px] top-[8px] h-[7px] w-[7px] rotate-45 bg-carbon lg:top-[4px] lg:left-[4px] ${i === 6 ? "bg-earth-deep" : ""}`} />
                  <h3 className="display display-sm !text-[clamp(1rem,1.45vw,1.35rem)] [overflow-wrap:anywhere]">
  {name}
</h3>
                  <p className="mt-2 text-sm text-stone lg:pr-2">{text}</p>
                </li>
              ))}
            </ol>
          </Reveal>
          <div className="mt-14">
            <TextLink href="/manufacturing">See each stage in detail</TextLink>
          </div>
        </div>
      </section>

      {/* 08 — Final CTA */}
      <section className="relative isolate overflow-hidden bg-carbon">
        <Image src="/images/stitch-2.jpg" alt="" aria-hidden="true" fill sizes="100vw" className="photo -z-10 object-cover opacity-40" />
        <div className="absolute inset-0 -z-10 bg-gradient-to-b from-carbon via-carbon/70 to-carbon" />
        <div className="mx-auto max-w-[1600px] px-5 py-28 text-center sm:px-8 lg:px-12 lg:py-44">
          <Reveal>
            <h2 className="display display-lg mx-auto max-w-5xl">
              Let&apos;s build something <span className="serif-em text-earth">distinct.</span>
            </h2>
            <p className="mx-auto mt-8 max-w-md text-lg text-bone/80">Have a collection in mind? Tell us what you&apos;re looking to develop.</p>
            <div className="mt-10 flex justify-center">
              <LinkButton href="/contact" variant="bone">
                Start a project
              </LinkButton>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
