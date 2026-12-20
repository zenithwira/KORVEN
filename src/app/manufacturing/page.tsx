import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { LinkButton } from "@/components/ui/Button";
import { Photo } from "@/components/ui/Photo";
import { Reveal } from "@/components/ui/Reveal";
import { StageDiagram } from "@/components/manufacturing/StageDiagram";
import { cn } from "@/lib/cn";

export const metadata: Metadata = {
  title: "Manufacturing",
  description:
    "From design and fabric selection to pattern, sampling, stitching, branding, inspection and packaging — how KORVEN develops a garment, stage by stage.",
  alternates: { canonical: "/manufacturing" },
};

const stages = [
  {
    id: "design",
    name: "Design & Development",
    lead: "Concept development and garment requirements.",
    text: "Sketches, references and tech packs are translated into a clear development brief — silhouette, fabric direction, branding plan and intended use — so every later decision has something to measure against.",
    facts: [
      ["You bring", "Sketches, reference garments or a tech pack"],
      ["We define", "Silhouette, fit intent, trims, branding plan"],
      ["Output", "Development brief and garment specification"],
    ],
    image: "/images/pattern-1.jpg",
    alt: "Pattern pieces, scissors and measuring tools on a dark worktable",
    image2: "/images/stitch-3.jpg",
    alt2: "Hands guiding fabric through a sewing machine",
  },
  {
    id: "fabric",
    name: "Fabric Selection",
    lead: "Material choices, weights and fabric characteristics.",
    text: "Fabric decides how a garment hangs, wears and takes branding. We compare compositions, weights and finishes against your references and recommend a base for the silhouette you want.",
    facts: [
      ["Typical bases", "Cotton jersey, French terry, fleece"],
      ["Considerations", "Weight, handle, drape, shrinkage, print suitability"],
      ["Output", "Fabric recommendation and swatch review"],
    ],
    image: "/images/fabric-fleece.jpg",
    alt: "Soft grey fleece fabric in close-up",
    image2: "/images/fabric-cotton.jpg",
    alt2: "Macro view of knitted grey cotton",
  },
  {
    id: "pattern",
    name: "Pattern & Sampling",
    lead: "Garment patterns, fit development and sample review.",
    text: "Patterns are developed or adapted from your block, then sampled and reviewed. Each round refines proportion, balance and detail until the garment looks the way it was imagined.",
    facts: [
      ["Pattern", "Block adaptation or custom pattern cutting"],
      ["Fit review", "Sample rounds with documented feedback"],
      ["Grading", "Size range agreed before production"],
    ],
    image: "/images/pattern-2.jpg",
    alt: "Hands cutting black fabric along a drawn line",
    image2: "/images/hoodie-back.jpg",
    alt2: "Man in a black hoodie looking over his shoulder",
  },
  {
    id: "stitching",
    name: "Cutting & Stitching",
    lead: "Garment construction and assembly.",
    text: "Panels are cut and assembled with seam types chosen for the fabric and the finish — reinforced where garments take strain, flat and clean where they touch skin.",
    facts: [
      ["Seam selection", "Matched to fabric weight and garment use"],
      ["Reinforcement", "Shoulder tape, bartacks, gusset detailing"],
      ["Output", "Construction notes carried into the specification"],
    ],
    image: "/images/stitch-1.jpg",
    alt: "Presser foot stitching fabric under warm light",
    image2: "/images/stitch-2.jpg",
    alt2: "Needle stitching dark fabric",
  },
  {
    id: "branding",
    name: "Printing & Embroidery",
    lead: "Branding and graphic application.",
    text: "Logos and graphics are applied where your brand needs to be seen. Placement, scale and method are confirmed against technical flats before anything is committed to garments.",
    facts: [
      ["Methods", "Screen printing, embroidery, labels"],
      ["Placement", "Confirmed against technical flats"],
      ["Artwork", "Vector or high-resolution files preferred"],
    ],
    image: "/images/print-1.jpg",
    alt: "Screen printing frame being worked by hand",
    image2: "/images/embroidery.jpg",
    alt2: "Hands embroidering a word onto white cloth",
  },
  {
    id: "inspection",
    name: "Quality Inspection",
    lead: "Review of garment details and finishing.",
    text: "Garments are checked against the specification — measurements, seams, branding application and finish — so what reaches you reflects what was approved in sampling.",
    facts: [
      ["Measurements", "Checked against the approved sample"],
      ["Construction", "Seams, stitching and reinforcement"],
      ["Branding", "Print, embroidery and label application"],
    ],
    image: "/images/label-1.jpg",
    alt: "Garment tag resting on grey textile",
    image2: "/images/stitch-3.jpg",
    alt2: "Close view of fabric moving through a sewing machine",
  },
  {
    id: "packaging",
    name: "Finishing & Packaging",
    lead: "Final presentation and packaging requirements.",
    text: "Pressing, trimming, labelling, folding and packing are planned from the start, so the garment arrives presented the way your customers should first see it.",
    facts: [
      ["Finishing", "Pressing, thread trimming, final check"],
      ["Labelling", "Hang tags, size and care labelling"],
      ["Packaging", "Folding and packing to your brief"],
    ],
    image: "/images/pack-1.jpg",
    alt: "Folded garment packed in a box with kraft paper",
    image2: "/images/pack-3.jpg",
    alt2: "Clothing neatly packed in a recyclable paper box",
  },
];

export default function ManufacturingPage() {
  return (
    <>
      {/* Hero */}
      <section className="relative isolate overflow-hidden bg-carbon">
        <Image src="/images/stitch-2.jpg" alt="" aria-hidden="true" fill priority sizes="100vw" className="photo -z-10 object-cover opacity-50" style={{ objectPosition: "50% 50%" }} />
        <div className="absolute inset-0 -z-10 bg-gradient-to-t from-carbon via-carbon/50 to-carbon/70" />
        <div className="mx-auto flex min-h-[88svh] max-w-[1600px] flex-col justify-end px-5 pb-14 pt-40 sm:px-8 lg:px-12 lg:pb-20">
          <h1 className="display display-xl !text-[clamp(2.7rem,9.5vw,9rem)]">
            <span className="line" style={{ ["--d" as string]: "0.1s" }}>
              <span>Built around</span>
            </span>
            <span className="line" style={{ ["--d" as string]: "0.22s" }}>
              <span>
                the <span className="serif-em text-earth">details.</span>
              </span>
            </span>
          </h1>
          <div className="enter mt-10 grid gap-8 lg:grid-cols-12" style={{ ["--d" as string]: "0.7s" }}>
            <p className="max-w-lg text-lg text-bone/85 lg:col-span-5">
              A garment is hundreds of small decisions. We organise them into seven stages so each one gets the attention it deserves.
            </p>
            <nav aria-label="Production stages" className="lg:col-span-7">
              <ul className="grid grid-cols-2 gap-x-6 border-t border-bone/25 sm:grid-cols-4">
                {stages.map((s) => (
                  <li key={s.id} className="border-b border-bone/15">
                    <a href={`#${s.id}`} className="ulink flex min-h-12 items-center py-3 text-sm text-bone/85 hover:text-bone">
                      {s.name}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          </div>
        </div>
      </section>

      {/* Stages */}
      {stages.map((s, i) => {
        const dark = i % 2 === 1;
        const flip = i % 3 === 1;
        return (
          <section
            key={s.id}
            id={s.id}
            className={cn("scroll-mt-16 overflow-hidden", dark ? "bg-carbon text-bone" : "bg-bone text-carbon", i % 2 === 0 && "hairlines")}
          >
            <div className="mx-auto grid max-w-[1600px] gap-12 px-5 py-20 sm:px-8 lg:grid-cols-12 lg:gap-14 lg:px-12 lg:py-32">
              <div className={cn("relative lg:col-span-6", flip ? "lg:order-2" : "lg:order-1")}>
                <Photo src={s.image} alt={s.alt} ratio={i % 2 ? "5 / 4" : "4 / 5"} sizes="(min-width: 1024px) 48vw, 100vw" />
                <Photo
                  src={s.image2}
                  alt={s.alt2}
                  ratio="1 / 1"
                  delay={0.2}
                  sizes="(min-width: 1024px) 20vw, 40vw"
                  className={cn("absolute -bottom-8 w-[38%] border-4", dark ? "border-carbon" : "border-bone", flip ? "-left-2 sm:-left-6" : "-right-2 sm:-right-6")}
                />
              </div>

              <div className={cn("flex flex-col justify-between gap-12 lg:col-span-6 lg:pt-6", flip ? "lg:order-1" : "lg:order-2")}>
                <div>
                  <Reveal className="flex items-baseline gap-4">
                    <span className={cn("font-mono text-sm", dark ? "text-earth" : "text-earth-deep")}>{String(i + 1).padStart(2, "0")}/07</span>
                    <span className={cn("grow-x block h-px flex-1", dark ? "bg-bone/30" : "bg-carbon/30")} />
                  </Reveal>
                  <Reveal delay={0.05}>
                    <h2 className="display display-lg mt-8 !text-[clamp(2rem,4.6vw,4.2rem)]">{s.name}</h2>
                    <p className={cn("mt-5 text-lg", dark ? "text-bone/90" : "text-carbon")}>{s.lead}</p>
                    <p className={cn("mt-4 max-w-xl", dark ? "text-bone/70" : "text-stone")}>{s.text}</p>
                  </Reveal>
                </div>

                <div className="grid gap-8 sm:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] sm:items-end">
                  <Reveal as="dl" className={cn("border-t", dark ? "border-bone/25" : "border-carbon/25")}>
                    {s.facts.map(([k, v]) => (
                      <div key={k} className={cn("border-b py-3", dark ? "border-bone/25" : "border-carbon/25")}>
                        <dt className={cn("label", dark ? "text-ash" : "text-stone")}>{k}</dt>
                        <dd className="mt-1 text-sm">{v}</dd>
                      </div>
                    ))}
                  </Reveal>
                  <Reveal className={cn(dark ? "text-bone/85" : "text-carbon/85")}>
                    <StageDiagram id={s.id} />
                  </Reveal>
                </div>
              </div>
            </div>
          </section>
        );
      })}

      {/* Closing */}
      <section className="bg-carbon">
        <div className="mx-auto grid max-w-[1600px] gap-12 px-5 py-24 sm:px-8 lg:grid-cols-12 lg:px-12 lg:py-36">
          <Reveal className="lg:col-span-7">
            <h2 className="display display-lg">
              Scoped around <span className="serif-em text-earth">your</span> project.
            </h2>
            <p className="mt-6 max-w-xl text-lg text-bone/75">
              Every collection is different. Quantities, timelines and specifications are confirmed once we&apos;ve reviewed your brief — so what we agree is accurate to what you&apos;re making.
            </p>
          </Reveal>
          <Reveal delay={0.12} className="flex flex-col justify-end gap-3 lg:col-span-5">
            <LinkButton href="/contact" variant="bone">
              Start a project
            </LinkButton>
            <LinkButton href="/configurator" variant="line-bone">
              Build a garment brief
            </LinkButton>
            <Link href="/private-label" className="ulink label mt-4 self-start py-2">
              How private label works →
            </Link>
          </Reveal>
        </div>
      </section>
    </>
  );
}
