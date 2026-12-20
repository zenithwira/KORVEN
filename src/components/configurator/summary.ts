import type { SummarySection } from "@/lib/enquiry";
import { formatBytes } from "@/lib/upload";
import {
  COLOURS,
  FABRICS,
  GARMENTS,
  METHODS,
  SIZES,
  getPlacement,
  type Artwork,
  type BrandElement,
  type ConfigState,
  type SizeId,
} from "./data";

export function compressSizes(sizes: SizeId[]): string {
  if (!sizes.length) return "Not specified";
  const idx = SIZES.map((s, i) => (sizes.includes(s) ? i : -1)).filter((i) => i >= 0);
  const contiguous = idx.every((v, i) => i === 0 || v === idx[i - 1] + 1);
  if (idx.length > 2 && contiguous) return `${SIZES[idx[0]]}–${SIZES[idx[idx.length - 1]]}`;
  return idx.map((i) => SIZES[i]).join(", ");
}

export function describeElement(e: BrandElement, s: ConfigState, artworks: Artwork[]): string {
  const p = getPlacement(s.garment, e.placementId);
  const m = METHODS.find((x) => x.id === e.method);
  const art = artworks.find((a) => a.id === e.artworkId);
  return `${p?.label ?? e.placementId} — ${m?.name ?? e.method} — ${
    art ? `${art.name} (${Math.round(e.scale * 100)}% of placement area)` : "artwork to be supplied"
  }`;
}

export function buildSections(s: ConfigState, artworks: Artwork[]): SummarySection[] {
  const g = GARMENTS[s.garment];
  const colour = COLOURS.find((c) => c.id === s.colour)?.name ?? s.colour;
  const fabric = FABRICS.find((f) => f.id === s.fabric);
  const used = artworks.filter((a) => s.elements.some((e) => e.artworkId === a.id));
  const methods = [...new Set(s.elements.map((e) => METHODS.find((m) => m.id === e.method)?.name))].filter(Boolean) as string[];
  const placements = [...new Set(s.elements.map((e) => getPlacement(s.garment, e.placementId)?.label))].filter(Boolean) as string[];

  return [
    {
      title: "Garment",
      rows: [
        ["Type", g.name],
        ["Colour", colour],
        ["Fabric", fabric ? fabric.name : s.fabric],
        ...(s.fabric === "custom" && s.customFabric.trim() ? ([["Fabric reference", s.customFabric.trim()]] as [string, string][]) : []),
      ],
    },
    {
      title: "Branding",
      rows: s.elements.length
        ? [
            ["Methods", methods.join(", ")],
            ["Placements", placements.join(", ")],
            ...s.elements.map((e, i) => [`Element ${i + 1}`, describeElement(e, s, artworks)] as [string, string]),
          ]
        : [["Branding", "No branding elements added"]],
    },
    {
      title: "Artwork",
      rows: used.length ? used.map((a) => [a.name, `${a.mime.includes("svg") ? "SVG" : a.mime.includes("jp") ? "JPG" : "PNG"} · ${formatBytes(a.size)}`] as [string, string]) : [["Files", "No artwork uploaded"]],
    },
    {
      title: "Production",
      rows: [
        ["Estimated quantity", s.quantity.trim() ? `${Number(s.quantity).toLocaleString("en-GB")} pieces (estimate)` : "Not specified"],
        ["Size range", compressSizes(s.sizes)],
        ["Additional requirements", s.notes.trim() || "None added"],
      ],
    },
  ];
}

export function sectionsToText(sections: SummarySection[]): string {
  return sections.map((sec) => `${sec.title.toUpperCase()}\n${sec.rows.map(([k, v]) => `• ${k}: ${v}`).join("\n")}`).join("\n\n");
}

export function buildWhatsAppText(
  s: ConfigState,
  artworks: Artwork[],
  who: { name?: string; company?: string },
): string {
  const head = `Hello KORVEN — project enquiry${who.name ? ` from ${who.name}` : ""}${who.company ? ` (${who.company})` : ""}.`;
  const foot = artworks.some((a) => s.elements.some((e) => e.artworkId === a.id))
    ? "\n\nI'll attach my artwork files in this chat."
    : "";
  return `${head}\n\n${sectionsToText(buildSections(s, artworks))}${foot}`;
}
