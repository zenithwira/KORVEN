"use client";

import { useState } from "react";
import { GarmentPreview } from "@/components/configurator/GarmentPreview";
import { COLOURS, GARMENTS, GARMENT_ORDER, type BrandElement, type GarmentId } from "@/components/configurator/data";
import { LinkButton } from "@/components/ui/Button";
import { cn } from "@/lib/cn";

const SAMPLE: Record<GarmentId, BrandElement[]> = {
  tshirt: [
    { id: "a", placementId: "left-chest", method: "embroidery", artworkId: null, scale: 0.8, ox: 0, oy: 0 },
    { id: "b", placementId: "hem-label", method: "woven-label", artworkId: null, scale: 1, ox: 0, oy: 0 },
  ],
  hoodie: [
    { id: "a", placementId: "left-chest", method: "embroidery", artworkId: null, scale: 0.8, ox: 0, oy: 0 },
    { id: "b", placementId: "left-sleeve", method: "screen-print", artworkId: null, scale: 0.9, ox: 0, oy: 0 },
  ],
  sweatshirt: [{ id: "a", placementId: "centre-chest", method: "screen-print", artworkId: null, scale: 0.7, ox: 0, oy: 0 }],
  joggers: [
    { id: "a", placementId: "left-thigh", method: "embroidery", artworkId: null, scale: 0.7, ox: 0, oy: 0 },
    { id: "b", placementId: "hem-label", method: "woven-label", artworkId: null, scale: 1, ox: 0, oy: 0 },
  ],
};

export function ConfiguratorTeaser() {
  const [garment, setGarment] = useState<GarmentId>("hoodie");
  const [colour, setColour] = useState("olive");
  const href = `/configurator?garment=${garment}&colour=${colour}`;

  return (
    <div className="grid items-stretch gap-0 lg:grid-cols-12">
      <div className="flex flex-col justify-between bg-bone p-6 text-carbon sm:p-10 lg:col-span-5 lg:p-14">
        <div>
          <h2 className="display text-[clamp(2.05rem,4.1vw,4.5rem)]">
            Configure your <span className="serif-em">garment.</span>
          </h2>
          <p className="mt-6 max-w-md text-stone">
            Choose the silhouette, colour and fabric. Add logos, graphics and labels. Upload artwork, place it, and send a complete brief — no account required.
          </p>
        </div>

        <div className="mt-10">
          <div role="group" aria-label="Garment" className="flex flex-wrap gap-2">
            {GARMENT_ORDER.map((id) => (
              <button
                key={id}
                type="button"
                aria-pressed={garment === id}
                onClick={() => setGarment(id)}
                className={cn("label min-h-11 border px-3.5 transition-colors", garment === id ? "border-carbon bg-carbon text-bone" : "border-carbon/35 hover:border-carbon")}
              >
                {GARMENTS[id].name}
              </button>
            ))}
          </div>
          <div role="group" aria-label="Colour" className="mt-5 flex flex-wrap gap-2.5">
            {COLOURS.map((c) => (
              <button
                key={c.id}
                type="button"
                aria-label={c.name}
                aria-pressed={colour === c.id}
                title={c.name}
                onClick={() => setColour(c.id)}
                className={cn("h-9 w-9 border transition-transform", colour === c.id ? "scale-110 border-carbon outline outline-1 outline-offset-2 outline-carbon" : "border-carbon/25 hover:scale-105")}
                style={{ background: c.hex }}
              />
            ))}
          </div>
          <LinkButton href={href} variant="carbon" className="mt-8 w-full sm:w-auto">
            Configure your garment
          </LinkButton>
        </div>
      </div>

      <div className="relative flex min-h-[420px] items-center justify-center overflow-hidden bg-[#2a2a27] p-6 lg:col-span-7">
        <div className="hairlines-dark absolute inset-0" aria-hidden="true" />
        <p className="label absolute left-5 top-5 text-bone/70">{GARMENTS[garment].name}</p>
        <p className="label absolute right-5 top-5 text-bone/70">{COLOURS.find((c) => c.id === colour)?.name}</p>
        <div key={garment} className="relative flex h-[min(62svh,520px)] w-full max-w-full items-center justify-center [animation:fade-in_.6s_ease_both]">
          <GarmentPreview garment={garment} colour={colour} view="front" elements={SAMPLE[garment]} guides className="h-full max-h-full w-auto max-w-full drop-shadow-[0_30px_40px_rgba(0,0,0,.4)]" />
        </div>
      </div>
    </div>
  );
}
