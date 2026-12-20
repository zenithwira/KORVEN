import type { Metadata } from "next";
import Image from "next/image";
import { LinkButton, TextLink } from "@/components/ui/Button";
import { Photo } from "@/components/ui/Photo";
import { Reveal } from "@/components/ui/Reveal";

export const metadata: Metadata = {
  title: "About",
  description: "KORVEN's approach to garment development: creative direction grounded in material, construction and close collaboration.",
  alternates: { canonical: "/about" },
};

const principles = [
  {
    name: "Creative direction",
    text: "Every collection begins with a point of view. Ours is to protect it — translating references, moods and sketches into garments that still feel like the idea they started as.",
    image: "/images/hoodie-studio.jpg",
    alt: "Young man in a black hoodie against a grey studio backdrop",
    position: "50% 25%",
  },
  {
    name: "Garment development",
    text: "Development is a conversation, not a hand-off. We ask early questions about fit, wear and finish, then refine through sampling until the garment is right.",
    image: "/images/pattern-2.jpg",
    alt: "Hands cutting black fabric",
    position: "50% 50%",
  },
  {
    name: "Material first",
    text: "Weight, drape and handle decide what a garment can be. We start from fabric and work outward — pattern, construction and branding follow the cloth.",
    image: "/images/fabric-fleece.jpg",
    alt: "Brushed fleece fabric in soft light",
    position: "50% 50%",
  },
  {
    name: "Attention to construction",
    text: "Seams, reinforcements, rib widths, label placement. The details people rarely mention are the ones they feel in the first wear and after the fiftieth wash.",
    image: "/images/stitch-1.jpg",
    alt: "Presser foot stitching fabric under warm light",
    position: "50% 55%",
  },
];

export default function AboutPage() {
  return (
    <>
      {/* Hero */}
      <section className="bg-carbon pt-32 lg:pt-44">
        <div className="mx-auto max-w-[1600px] px-5 sm:px-8 lg:px-12">
          <h1 className="display display-xl !text-[clamp(2.6rem,8.6vw,8.2rem)]">
            <span className="line" style={{ ["--d" as string]: "0.1s" }}>
              <span>Ideas are cheap.</span>
            </span>
            <span className="line" style={{ ["--d" as string]: "0.22s" }}>
              <span>
                Garments are <span className="serif-em text-earth">decisions.</span>
              </span>
            </span>
          </h1>
          <div className="mt-16 grid gap-3 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <Photo src="/images/tee-2.jpg" alt="Man in an oversized white tee in a dark studio" ratio="4 / 5" position="50% 20%" priority reveal={false} sizes="(min-width: 1024px) 40vw, 100vw" />
            </div>
            <div className="flex flex-col justify-between gap-10 lg:col-span-4 lg:col-start-7 lg:pt-24">
              <p className="text-lg text-bone/80">
                KORVEN is a private-label apparel studio. We work with brands that know what they want to say and need a partner to say it in cotton, terry and fleece.
              </p>
              <Photo src="/images/stitch-3.jpg" alt="Hands guiding fabric through a sewing machine" ratio="4 / 3" sizes="(min-width: 1024px) 28vw, 100vw" delay={0.15} />
            </div>
          </div>
        </div>
      </section>

      {/* Statement */}
      <section className="bg-carbon">
        <div className="mx-auto max-w-[1600px] px-5 py-28 sm:px-8 lg:px-12 lg:py-44">
          <Reveal>
            <p className="display display-lg max-w-6xl !text-[clamp(1.8rem,4.6vw,4.4rem)] !leading-[1.04]">
              The gap between a sketch and a garment is where most ideas <span className="serif-em text-earth">lose their edge.</span> We work in that gap.
            </p>
          </Reveal>
        </div>
      </section>

      {/* Principles */}
      <section className="bg-bone text-carbon">
        <div className="mx-auto max-w-[1600px] px-5 sm:px-8 lg:px-12">
          {principles.map((p, i) => {
            const flip = i % 2 === 1;
            return (
              <div key={p.name} className="grid items-center gap-10 border-b border-carbon/20 py-20 last:border-b-0 lg:grid-cols-12 lg:gap-16 lg:py-32">
                <div className={flip ? "lg:order-2 lg:col-span-5 lg:col-start-8" : "lg:col-span-5"}>
                  <Photo src={p.image} alt={p.alt} ratio={i % 2 ? "4 / 5" : "5 / 6"} position={p.position} sizes="(min-width: 1024px) 40vw, 100vw" />
                </div>
                <Reveal className={flip ? "lg:order-1 lg:col-span-6" : "lg:col-span-6 lg:col-start-7"}>
                  <h2 className="display display-lg !text-[clamp(2rem,4.8vw,4.4rem)]">{p.name}</h2>
                  <p className="mt-6 max-w-lg text-lg text-stone">{p.text}</p>
                </Reveal>
              </div>
            );
          })}
        </div>
      </section>

      {/* Creativity × manufacturing */}
      <section className="relative isolate overflow-hidden bg-carbon">
        <Image src="/images/pattern-1.jpg" alt="" aria-hidden="true" fill sizes="100vw" className="photo -z-10 object-cover opacity-45" />
        <div className="absolute inset-0 -z-10 bg-gradient-to-b from-carbon via-carbon/60 to-carbon" />
        <div className="mx-auto grid max-w-[1600px] gap-12 px-5 py-28 sm:px-8 lg:grid-cols-12 lg:px-12 lg:py-48">
          <Reveal className="lg:col-span-7">
            <h2 className="display display-lg">
              Creativity needs <br />
              <span className="serif-em text-earth">construction.</span>
            </h2>
          </Reveal>
          <Reveal delay={0.12} className="prose-k lg:col-span-4 lg:col-start-9 lg:self-end">
            <p className="text-lg text-bone/85">A well-drawn garment still has to be cut, stitched, washed and worn. The most distinctive designs are the ones where the creative idea and the manufacturing reality were solved together.</p>
            <p className="text-bone/70">That is the relationship we care about: designers who understand how it is made, and makers who understand why it was drawn.</p>
          </Reveal>
        </div>
      </section>

      {/* Collaboration */}
      <section className="bg-bone-2 text-carbon">
        <div className="mx-auto grid max-w-[1600px] gap-12 px-5 py-24 sm:px-8 lg:grid-cols-12 lg:px-12 lg:py-36">
          <Reveal className="lg:col-span-5">
            <h2 className="display display-lg !text-[clamp(2rem,4.8vw,4.4rem)]">Collaboration, plainly.</h2>
          </Reveal>
          <div className="lg:col-span-6 lg:col-start-7">
            <ul className="border-t border-carbon/30">
              {[
                ["Clear briefs", "We ask early so there are fewer surprises later."],
                ["Honest feedback", "If something won't work as drawn, we say so — and suggest what will."],
                ["Documented decisions", "What was agreed in sampling is what goes into production."],
                ["Your brand, front and centre", "Private label means your identity on every label, tag and box."],
              ].map(([t, d], i) => (
                <Reveal as="li" key={t} delay={i * 0.05} className="grid gap-1 border-b border-carbon/30 py-6 sm:grid-cols-[13rem_1fr]">
                  <span className="display display-sm">{t}</span>
                  <span className="text-stone">{d}</span>
                </Reveal>
              ))}
            </ul>
            <div className="mt-10 flex flex-col gap-3 sm:flex-row sm:items-center">
              <LinkButton href="/contact" variant="carbon">
                Start a project
              </LinkButton>
              <TextLink href="/private-label">Private label</TextLink>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
