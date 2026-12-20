"use client";

import { useMemo, useState } from "react";
import { GarmentPreview } from "@/components/configurator/GarmentPreview";
import { COLOURS, type Artwork, type BrandElement, type GarmentId, type MethodId, type ViewId } from "@/components/configurator/data";
import { Photo } from "@/components/ui/Photo";
import { cn } from "@/lib/cn";

type Mark = "logo" | "label" | "graphic";

function markSvg(kind: Mark, ink: string): { url: string; w: number; h: number } {
  let body = "";
  let w = 100;
  let h = 100;
  if (kind === "logo") {
    body = `<path d="M10 10H48V30H30V42H62L50 58H30V90H10Z" fill="${ink}"/><path d="M58 10H90V38L58 70Z" fill="${ink}" opacity=".85"/><path d="M58 78H90V90H58Z" fill="${ink}"/>`;
  } else if (kind === "label") {
    w = 160;
    h = 56;
    body = `<rect x="2" y="2" width="156" height="52" fill="none" stroke="${ink}" stroke-width="3"/><path d="M18 18H84V26H18ZM18 32H62V38H18Z" fill="${ink}"/><path d="M104 14L142 14L142 42L104 42Z" fill="${ink}" opacity=".9"/>`;
  } else {
    w = 120;
    h = 140;
    body = `<g fill="none" stroke="${ink}" stroke-width="4"><circle cx="60" cy="56" r="48"/><circle cx="60" cy="56" r="34"/><circle cx="60" cy="56" r="20"/><path d="M6 128H114M18 118H102"/></g><path d="M60 8V104" stroke="${ink}" stroke-width="4"/>`;
  }
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}">${body}</svg>`;
  return { url: `data:image/svg+xml;utf8,${encodeURIComponent(svg)}`, w, h };
}

interface Item {
  id: string;
  name: string;
  text: string;
  garment: GarmentId;
  view: ViewId;
  where: string;
  els: { placementId: string; method: MethodId; mark: Mark; scale?: number }[];
}

const ITEMS: Item[] = [
  { id: "neck", name: "Neck labels", text: "The first detail people read inside the garment — printed or woven, tagless or taped.", garment: "sweatshirt", view: "back", where: "Back neck, inside", els: [{ placementId: "neck-label", method: "printed-label", mark: "label", scale: 1 }] },
  { id: "hem", name: "Hem labels", text: "A small flag at the side seam or hem that signals the brand from the outside.", garment: "tshirt", view: "front", where: "Side seam, hem", els: [{ placementId: "hem-label", method: "woven-label", mark: "label", scale: 1 }] },
  { id: "woven", name: "Woven labels", text: "Dense, durable and tactile. Woven labels give a garment a finished, premium edge.", garment: "joggers", view: "back", where: "Waistband, back", els: [{ placementId: "waist-label", method: "woven-label", mark: "label", scale: 1 }, { placementId: "back-pocket", method: "embroidery", mark: "logo", scale: 0.75 }] },
  { id: "embroidery", name: "Embroidery", text: "Stitched marks for chests, sleeves and hems — understated and long-lasting.", garment: "hoodie", view: "front", where: "Left chest, sleeve", els: [{ placementId: "left-chest", method: "embroidery", mark: "logo", scale: 0.85 }, { placementId: "left-sleeve", method: "embroidery", mark: "logo", scale: 0.8 }] },
  { id: "screen", name: "Screen printing", text: "From a clean chest logo to a full-back statement graphic.", garment: "tshirt", view: "back", where: "Full back", els: [{ placementId: "full-back", method: "screen-print", mark: "graphic", scale: 0.8 }] },
  { id: "graphics", name: "Custom graphics", text: "Artwork built for the garment: scale, placement and method planned together.", garment: "hoodie", view: "back", where: "Centre back", els: [{ placementId: "centre-back", method: "screen-print", mark: "graphic", scale: 0.85 }] },
  { id: "packaging", name: "Packaging", text: "Folded, labelled and packed to your presentation brief — tissue, tags, boxes and mailers.", garment: "tshirt", view: "front", where: "Finished presentation", els: [] },
];

const SWATCHES = ["black", "bone", "olive", "burgundy", "grey"];

export function BrandingShowcase() {
  const [id, setId] = useState("embroidery");
  const [colour, setColour] = useState("black");
  const item = ITEMS.find((i) => i.id === id)!;
  const hex = COLOURS.find((c) => c.id === colour)!.hex;
  const light = parseInt(hex.slice(1, 3), 16) * 0.3 + parseInt(hex.slice(3, 5), 16) * 0.59 + parseInt(hex.slice(5, 7), 16) * 0.11 > 125;
  const ink = light ? "#171717" : "#e9e5dc";

  const { elements, artworks } = useMemo(() => {
    const arts: Artwork[] = [];
    const els: BrandElement[] = item.els.map((e, i) => {
      const m = markSvg(e.mark, ink);
      const art: Artwork = { id: `s${i}`, name: "sample", mime: "image/svg+xml", size: 0, dataUrl: m.url, w: m.w, h: m.h, file: new File([], "sample.svg") };
      arts.push(art);
      return { id: `e${i}`, placementId: e.placementId, method: e.method, artworkId: art.id, scale: e.scale ?? 0.8, ox: 0, oy: 0 };
    });
    return { elements: els, artworks: arts };
  }, [item, ink]);

  return (
    <div className="grid gap-10 lg:grid-cols-12 lg:gap-14 [&>*]:min-w-0">
      <div className="lg:col-span-5">
        <ul role="tablist" aria-label="Branding options" className="no-scrollbar -mx-5 flex gap-2 overflow-x-auto px-5 pb-2 lg:mx-0 lg:block lg:overflow-visible lg:border-t lg:border-bone/20 lg:px-0 lg:pb-0">
          {ITEMS.map((it) => {
            const on = it.id === id;
            return (
              <li key={it.id} role="presentation" className="shrink-0 lg:border-b lg:border-bone/20">
                <button
                  role="tab"
                  aria-selected={on}
                  aria-controls="branding-stage"
                  id={`bt-${it.id}`}
                  type="button"
                  onClick={() => setId(it.id)}
                  className={cn(
                    "group flex min-h-12 w-full items-center justify-between gap-4 border px-4 py-3 text-left transition-colors lg:border-0 lg:px-0 lg:py-5",
                    on ? "border-bone bg-bone text-carbon lg:bg-transparent lg:text-bone" : "border-bone/25 text-bone/60 hover:text-bone",
                  )}
                >
                  <span className="display display-sm !text-[1.05rem] lg:!text-[clamp(1.25rem,2vw,1.6rem)]">{it.name}</span>
                  <span aria-hidden="true" className={cn("hidden transition-transform duration-500 lg:inline", on && "translate-x-2 text-earth")}>
                    →
                  </span>
                </button>
                <div className={cn("hidden overflow-hidden transition-[max-height,opacity] duration-700 lg:block", on ? "max-h-40 opacity-100" : "max-h-0 opacity-0")}>
                  <p className="max-w-sm pb-5 text-bone/70">{it.text}</p>
                </div>
              </li>
            );
          })}
        </ul>
        <p className="mt-4 text-bone/70 lg:hidden">{item.text}</p>
      </div>

      <div id="branding-stage" role="tabpanel" aria-labelledby={`bt-${id}`} className="lg:col-span-7">
        {item.id === "packaging" ? (
          <div className="grid grid-cols-5 gap-3">
            <Photo src="/images/pack-2.jpg" alt="Garment folded in a cardboard box with paper" ratio="4 / 5" className="col-span-3" sizes="(min-width: 1024px) 28vw, 60vw" reveal={false} />
            <Photo src="/images/pack-3.jpg" alt="Clothing neatly packed in a paper box" ratio="3 / 5" className="col-span-2 mt-10" sizes="(min-width: 1024px) 20vw, 40vw" reveal={false} />
          </div>
        ) : (
          <div className="hairlines-dark relative flex aspect-[5/6] max-h-[78svh] items-center justify-center overflow-hidden bg-[#2a2a27] p-6 sm:aspect-[4/3] lg:aspect-[5/5]">
            <div key={`${item.garment}-${item.view}`} className="flex h-full items-center justify-center [animation:fade-in_.7s_ease_both]">
              <GarmentPreview garment={item.garment} colour={colour} view={item.view} elements={elements} artworks={artworks} guides className="h-full w-auto drop-shadow-[0_30px_40px_rgba(0,0,0,.4)]" />
            </div>
            <p className="label absolute left-4 top-4 text-bone/80">{item.where}</p>
            <p className="label absolute right-4 top-4 text-bone/80">{item.view}</p>
            <div role="group" aria-label="Garment colour" className="absolute bottom-4 left-4 flex gap-2">
              {SWATCHES.map((c) => (
                <button
                  key={c}
                  type="button"
                  aria-label={COLOURS.find((x) => x.id === c)!.name}
                  aria-pressed={colour === c}
                  onClick={() => setColour(c)}
                  className={cn("h-8 w-8 border transition-transform", colour === c ? "scale-110 border-bone outline outline-1 outline-offset-2 outline-bone" : "border-bone/30")}
                  style={{ background: COLOURS.find((x) => x.id === c)!.hex }}
                />
              ))}
            </div>
          </div>
        )}
        <p className="mt-4 text-sm text-ash">Illustrative marks shown to demonstrate placement. Your artwork, sizes and methods are confirmed in development.</p>
      </div>
    </div>
  );
}
