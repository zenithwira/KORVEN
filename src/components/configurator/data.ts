/**
 * Configurator domain model. Pure data + types — shared by the preview,
 * the summary generator and the product catalogue.
 */
export type GarmentId = "tshirt" | "hoodie" | "sweatshirt" | "joggers";
export type ViewId = "front" | "back";
export type Rect = { x: number; y: number; w: number; h: number };
export type PlacementGroup = "Front" | "Back" | "Sleeves" | "Labels";

export interface Placement {
  id: string;
  label: string;
  group: PlacementGroup;
  view: ViewId;
  rect: Rect;
}

export const VIEWBOX = { w: 400, h: 480 };

const P = (id: string, label: string, group: PlacementGroup, view: ViewId, x: number, y: number, w: number, h: number): Placement => ({
  id,
  label,
  group,
  view,
  rect: { x, y, w, h },
});

export const GARMENTS: Record<
  GarmentId,
  { id: GarmentId; name: string; blurb: string; placements: Placement[]; category: string }
> = {
  tshirt: {
    id: "tshirt",
    name: "Oversized T-shirt",
    blurb: "Boxy, drop-shoulder jersey silhouette.",
    category: "oversized-tshirts",
    placements: [
      P("left-chest", "Left Chest", "Front", "front", 232, 112, 40, 40),
      P("centre-chest", "Centre Chest", "Front", "front", 150, 112, 100, 90),
      P("full-front", "Full Front", "Front", "front", 132, 106, 136, 230),
      P("upper-back", "Upper Back", "Back", "back", 150, 96, 100, 70),
      P("centre-back", "Centre Back", "Back", "back", 150, 130, 100, 110),
      P("full-back", "Full Back", "Back", "back", 132, 98, 136, 240),
      P("left-sleeve", "Left Sleeve", "Sleeves", "front", 324, 136, 26, 26),
      P("right-sleeve", "Right Sleeve", "Sleeves", "front", 50, 136, 26, 26),
      P("neck-label", "Neck Label", "Labels", "back", 178, 72, 44, 20),
      P("hem-label", "Hem Label", "Labels", "front", 262, 402, 28, 22),
    ],
  },
  hoodie: {
    id: "hoodie",
    name: "Pullover Hoodie",
    blurb: "Hooded fleece-back pullover with kangaroo pocket.",
    category: "hoodies",
    placements: [
      P("left-chest", "Left Chest", "Front", "front", 234, 120, 38, 38),
      P("centre-chest", "Centre Chest", "Front", "front", 152, 124, 96, 80),
      P("full-front", "Full Front", "Front", "front", 135, 118, 130, 190),
      P("upper-back", "Upper Back", "Back", "back", 150, 130, 100, 64),
      P("centre-back", "Centre Back", "Back", "back", 150, 150, 100, 120),
      P("full-back", "Full Back", "Back", "back", 132, 130, 136, 250),
      P("left-sleeve", "Left Sleeve", "Sleeves", "front", 306, 200, 26, 40),
      P("right-sleeve", "Right Sleeve", "Sleeves", "front", 68, 200, 26, 40),
      P("neck-label", "Neck Label", "Labels", "back", 178, 108, 44, 20),
      P("hem-label", "Hem Label", "Labels", "front", 258, 427, 28, 18),
    ],
  },
  sweatshirt: {
    id: "sweatshirt",
    name: "Crewneck Sweatshirt",
    blurb: "Ribbed crew collar, cuffs and hem.",
    category: "sweatshirts",
    placements: [
      P("left-chest", "Left Chest", "Front", "front", 234, 108, 38, 38),
      P("centre-chest", "Centre Chest", "Front", "front", 152, 112, 96, 90),
      P("full-front", "Full Front", "Front", "front", 135, 104, 130, 250),
      P("upper-back", "Upper Back", "Back", "back", 150, 96, 100, 70),
      P("centre-back", "Centre Back", "Back", "back", 150, 130, 100, 120),
      P("full-back", "Full Back", "Back", "back", 132, 98, 136, 260),
      P("left-sleeve", "Left Sleeve", "Sleeves", "front", 306, 200, 26, 40),
      P("right-sleeve", "Right Sleeve", "Sleeves", "front", 68, 200, 26, 40),
      P("neck-label", "Neck Label", "Labels", "back", 178, 78, 44, 18),
      P("hem-label", "Hem Label", "Labels", "front", 258, 427, 28, 18),
    ],
  },
  joggers: {
    id: "joggers",
    name: "Joggers",
    blurb: "Wide-leg jogger with ribbed cuffs.",
    category: "joggers",
    placements: [
      P("left-thigh", "Left Thigh", "Front", "front", 222, 130, 50, 56),
      P("right-thigh", "Right Thigh", "Front", "front", 128, 130, 50, 56),
      P("back-pocket", "Back Pocket", "Back", "back", 224, 100, 40, 40),
      P("centre-back", "Centre Back", "Back", "back", 160, 160, 80, 60),
      P("waist-label", "Waistband Label", "Labels", "back", 176, 48, 48, 20),
      P("hem-label", "Hem Label", "Labels", "front", 232, 412, 44, 18),
    ],
  },
};

export const GARMENT_ORDER: GarmentId[] = ["tshirt", "hoodie", "sweatshirt", "joggers"];

export interface Colour {
  id: string;
  name: string;
  hex: string;
}

export const COLOURS: Colour[] = [
  { id: "black", name: "Black", hex: "#1a1a19" },
  { id: "charcoal", name: "Charcoal", hex: "#403f3c" },
  { id: "grey", name: "Heather Grey", hex: "#9c9b95" },
  { id: "bone", name: "Bone", hex: "#e3ddcf" },
  { id: "sand", name: "Sand", hex: "#bba98c" },
  { id: "brown", name: "Umber", hex: "#6b5441" },
  { id: "olive", name: "Olive", hex: "#5a5f43" },
  { id: "burgundy", name: "Burgundy", hex: "#5b1f2a" },
  { id: "navy", name: "Navy", hex: "#232b3c" },
];

export type FabricId = "cotton" | "french-terry" | "fleece" | "custom";

export interface Fabric {
  id: FabricId;
  name: string;
  description: string;
  traits: string[];
  suits: GarmentId[];
}

export const FABRICS: Fabric[] = [
  {
    id: "cotton",
    name: "100% Cotton",
    description: "Dense cotton jersey with a clean surface — the base for a structured, boxy tee.",
    traits: ["Smooth hand-feel", "Holds shape", "Takes print cleanly"],
    suits: ["tshirt", "sweatshirt"],
  },
  {
    id: "french-terry",
    name: "French Terry",
    description: "Looped back, flat face. A balanced weight for sweatshirts, hoodies and joggers.",
    traits: ["Soft looped back", "Year-round weight", "Clean drape"],
    suits: ["hoodie", "sweatshirt", "joggers", "tshirt"],
  },
  {
    id: "fleece",
    name: "Fleece",
    description: "Brushed interior for a heavier, warmer hand. Built for statement hoodies and joggers.",
    traits: ["Brushed interior", "Heavier hand", "Substantial drape"],
    suits: ["hoodie", "sweatshirt", "joggers"],
  },
  {
    id: "custom",
    name: "Custom Fabric",
    description: "Bring a reference swatch or specification. Feasibility is reviewed against your brief.",
    traits: ["Brief-led", "Swatch or spec reference", "Reviewed per project"],
    suits: ["tshirt", "hoodie", "sweatshirt", "joggers"],
  },
];

export type MethodId = "screen-print" | "embroidery" | "woven-label" | "printed-label" | "custom";

export interface Method {
  id: MethodId;
  name: string;
  short: string;
  description: string;
  groups: PlacementGroup[];
}

export const METHODS: Method[] = [
  { id: "screen-print", name: "Screen Printing", short: "SCREEN", description: "Graphics and logos applied by screen print.", groups: ["Front", "Back", "Sleeves"] },
  { id: "embroidery", name: "Embroidery", short: "EMB.", description: "Stitched logos and marks on the garment face.", groups: ["Front", "Back", "Sleeves"] },
  { id: "woven-label", name: "Woven Label", short: "WOVEN", description: "Woven neck, hem or waistband labels.", groups: ["Labels"] },
  { id: "printed-label", name: "Printed Label", short: "PRINT", description: "Printed labels and heat-applied care/size marks.", groups: ["Labels"] },
  { id: "custom", name: "Custom Branding", short: "CUSTOM", description: "Another technique — describe it in your notes.", groups: ["Front", "Back", "Sleeves", "Labels"] },
];

export const SIZES = ["XS", "S", "M", "L", "XL", "XXL", "3XL"] as const;
export type SizeId = (typeof SIZES)[number];

export interface BrandElement {
  id: string;
  placementId: string;
  method: MethodId;
  artworkId: string | null;
  /** 0.25–1 — fraction of the placement area the artwork may occupy. */
  scale: number;
  /** -1…1 — position within the free travel of the placement area. */
  ox: number;
  oy: number;
}

export interface Artwork {
  id: string;
  name: string;
  mime: string;
  size: number;
  dataUrl: string;
  w: number;
  h: number;
  file: File;
}

export interface ConfigState {
  garment: GarmentId;
  view: ViewId;
  colour: string;
  fabric: FabricId;
  customFabric: string;
  elements: BrandElement[];
  selectedId: string | null;
  sizes: SizeId[];
  quantity: string;
  notes: string;
}

export const DEFAULT_STATE: ConfigState = {
  garment: "hoodie",
  view: "front",
  colour: "black",
  fabric: "french-terry",
  customFabric: "",
  elements: [],
  selectedId: null,
  sizes: ["S", "M", "L", "XL"],
  quantity: "",
  notes: "",
};

export function getPlacement(garment: GarmentId, id: string): Placement | undefined {
  return GARMENTS[garment].placements.find((p) => p.id === id);
}

export function methodsFor(group: PlacementGroup): Method[] {
  return METHODS.filter((m) => m.groups.includes(group));
}

export function isGarmentId(v: unknown): v is GarmentId {
  return typeof v === "string" && v in GARMENTS;
}

export function colourById(id: string): Colour {
  return COLOURS.find((c) => c.id === id) ?? COLOURS[0];
}

/** Callout anchor points (SVG units, front view) used for product construction diagrams. */
export const CALLOUTS: Record<GarmentId, { x: number; y: number }[]> = {
  tshirt: [
    { x: 200, y: 76 },
    { x: 100, y: 120 },
    { x: 58, y: 186 },
    { x: 108, y: 300 },
    { x: 200, y: 432 },
  ],
  hoodie: [
    { x: 200, y: 38 },
    { x: 82, y: 150 },
    { x: 68, y: 396 },
    { x: 200, y: 366 },
    { x: 150, y: 436 },
  ],
  sweatshirt: [
    { x: 200, y: 76 },
    { x: 88, y: 128 },
    { x: 68, y: 396 },
    { x: 108, y: 320 },
    { x: 150, y: 436 },
  ],
  joggers: [
    { x: 200, y: 58 },
    { x: 142, y: 128 },
    { x: 200, y: 222 },
    { x: 100, y: 280 },
    { x: 140, y: 422 },
  ],
};
