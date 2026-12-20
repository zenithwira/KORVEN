import type { Metadata } from "next";
import { Configurator } from "@/components/configurator/Configurator";
import { isGarmentId } from "@/components/configurator/data";
import { LinkButton } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { WHATSAPP_NUMBER } from "@/lib/site";

export const metadata: Metadata = {
  title: "Garment Configurator",
  description:
    "Build a garment brief: choose a silhouette, colour and fabric, place logos and labels, upload artwork and send a complete specification to KORVEN.",
  alternates: { canonical: "/configurator" },
};

export default async function ConfiguratorPage({ searchParams }: { searchParams: Promise<{ garment?: string; colour?: string }> }) {
  const { garment, colour } = await searchParams;
  return (
    <>
      <div className="pt-[72px]">
        <h1 className="sr-only">KORVEN Garment Configurator</h1>
        <Configurator initialGarment={isGarmentId(garment) ? garment : undefined} initialColour={colour} />
      </div>
      <section className="border-t border-bone/10 bg-carbon">
        <div className="mx-auto grid max-w-[1600px] gap-12 px-5 py-20 sm:px-8 lg:grid-cols-12 lg:px-12 lg:py-28">
          <Reveal className="lg:col-span-5">
            <h2 className="display display-md">A brief, not a basket.</h2>
          </Reveal>
          <Reveal delay={0.1} className="grid gap-10 sm:grid-cols-3 lg:col-span-7">
            {[
              ["Temporary by design", "Your configuration lives in this browser tab. Nothing is saved to an account — refresh and it resets."],
              ["Sent only when you choose", `Artwork and details leave your device only when you send the enquiry${WHATSAPP_NUMBER ? " by email, or share the summary on WhatsApp" : " by email"}.`],
              ["Reviewed by people", "We read every brief, confirm what's feasible and come back with questions, options and next steps."],
            ].map(([t, d]) => (
              <div key={t}>
                <h3 className="display display-sm">{t}</h3>
                <p className="mt-3 text-sm text-bone/70">{d}</p>
              </div>
            ))}
          </Reveal>
          <div className="lg:col-span-12">
            <LinkButton href="/contact" variant="line-bone">
              Prefer to write it out? Start a project
            </LinkButton>
          </div>
        </div>
      </section>
    </>
  );
}
