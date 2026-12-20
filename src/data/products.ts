import type { GarmentId } from "@/components/configurator/data";

export type CategoryId = "oversized-tshirts" | "hoodies" | "sweatshirts" | "joggers" | "custom-garments";

export interface ProductImage {
  src: string;
  alt: string;
  position?: string;
  /** CMS photography is displayed as supplied (no monochrome treatment). */
  raw?: boolean;
}

export interface Product {
  slug: string;
  name: string;
  category: CategoryId;
  /** Configurator garment this product opens, or null for open-brief garments. */
  garment: GarmentId | null;
  /** Configurator colour id used for the technical flats. */
  colour: string;
  summary: string;
  overview: string;
  story: { headline: string; body: string };
  layout: "immersive" | "split" | "editorial";
  images: ProductImage[];
  details: ProductImage[];
  fabric: { composition: string; weight: string; finish: string; notes: string };
  fit: { silhouette: string; notes: string[]; sizeRange: string; /** 0 = regular … 1 = oversized */ scale: number };
  /** Ordered to match the construction callouts on the technical flat. */
  construction: string[];
  customisation: { printing: string[]; embroidery: string[]; labels: string[]; other: string[] };
}

export const CATEGORIES: { id: CategoryId; name: string; blurb: string; cover: ProductImage }[] = [
  {
    id: "oversized-tshirts",
    name: "Oversized T-shirts",
    blurb: "Boxy heavyweight jersey with a dropped shoulder.",
    cover: { src: "/images/tee-2.jpg", alt: "Oversized white t-shirt worn in a dark studio", position: "50% 30%" },
  },
  {
    id: "hoodies",
    name: "Hoodies",
    blurb: "Substantial fleece pullovers with a considered hood.",
    cover: { src: "/images/hoodie-studio.jpg", alt: "Black pullover hoodie photographed against a grey backdrop", position: "50% 30%" },
  },
  {
    id: "sweatshirts",
    name: "Sweatshirts",
    blurb: "Crewneck silhouettes in terry and brushed fleece.",
    cover: { src: "/images/sweat-4.jpg", alt: "Cream crewneck sweatshirt in soft daylight", position: "50% 40%" },
  },
  {
    id: "joggers",
    name: "Joggers",
    blurb: "Wide and tapered leg shapes with ribbed cuffs.",
    cover: { src: "/images/joggers-1.jpg", alt: "Monochrome portrait of a model in a grey tracksuit", position: "50% 50%" },
  },
  {
    id: "custom-garments",
    name: "Custom Garments",
    blurb: "Open-brief development from sketch to sample.",
    cover: { src: "/images/pattern-1.jpg", alt: "Pattern pieces and scissors laid out on dark fabric", position: "50% 50%" },
  },
];

export const SPEC_NOTE =
  "Reference specifications describe the intended development direction for this garment. Fabric, weight, finishing and construction are confirmed with you during sampling.";

export const PRODUCTS: Product[] = [
  {
    slug: "heavyweight-boxy-tee",
    name: "Heavyweight Boxy Tee",
    category: "oversized-tshirts",
    garment: "tshirt",
    colour: "bone",
    summary: "A dense cotton jersey tee with a square body and dropped shoulder.",
    overview:
      "The foundation of most streetwear collections. A square body, a wide neck rib and a shoulder that sits low — cut to hang away from the body rather than cling to it.",
    story: {
      headline: "Weight is the first thing people feel.",
      body: "A heavyweight tee lives or dies on its jersey. We start from the hand-feel you want and work back to yarn, knit and wash — then build the pattern around how that cloth wants to fall.",
    },
    layout: "split",
    images: [
      { src: "/images/tee-2.jpg", alt: "Man in an oversized white t-shirt posing in a dark studio", position: "50% 25%" },
      { src: "/images/tee-1.jpg", alt: "Model in an oversized grey tee and cap on a white background", position: "50% 30%" },
    ],
    details: [
      { src: "/images/fabric-cotton.jpg", alt: "Macro view of tightly knit grey cotton fabric" },
      { src: "/images/stitch-2.jpg", alt: "Sewing machine needle stitching dark fabric" },
    ],
    fabric: {
      composition: "100% cotton jersey",
      weight: "Reference 240–280 gsm",
      finish: "Garment wash and pre-shrink to be agreed in sampling",
      notes: "Combed or carded yarn, and surface finish, can be matched to the handle you want.",
    },
    fit: {
      silhouette: "Boxy, dropped shoulder, cropped-to-hip length",
      notes: ["Wide, flat-lying neck rib", "Sleeve opening generous through the bicep", "Length tuned to sit at the hip"],
      sizeRange: "XS–3XL, graded to your block",
      scale: 0.85,
    },
    construction: [
      "Neck rib, double-needle topstitched with a back-neck tape",
      "Dropped shoulder seam, reinforced with shoulder tape",
      "Sleeve hem coverstitched, hem depth set by your reference",
      "Side seams — tubular or cut-and-sewn, per the pattern",
      "Coverstitched body hem for a clean, flat finish",
    ],
    customisation: {
      printing: ["Screen print — chest, back, sleeve", "Large-format back graphics", "Puff and discharge approaches reviewed per artwork"],
      embroidery: ["Chest logo embroidery", "Sleeve and hem embroidery marks"],
      labels: ["Woven neck label", "Printed neck label", "Hem flag label"],
      other: ["Custom hang tags", "Garment dye or wash development"],
    },
  },
  {
    slug: "washed-drop-shoulder-tee",
    name: "Washed Drop-Shoulder Tee",
    category: "oversized-tshirts",
    garment: "tshirt",
    colour: "charcoal",
    summary: "A softly washed oversized tee for a lived-in, faded character.",
    overview:
      "Where the boxy tee is crisp, this one is worn-in from the start. Built for garment-wash development, with an easy, slightly longer body and a relaxed sleeve.",
    story: {
      headline: "Finish is a design decision.",
      body: "Washes change colour, hand and shape. We treat them as part of the pattern: sample, review, adjust, and lock the recipe before a collection is cut.",
    },
    layout: "editorial",
    images: [
      { src: "/images/tee-3.jpg", alt: "Woman in a black oversized t-shirt against a light background", position: "50% 30%" },
      { src: "/images/tee-1.jpg", alt: "Full-length view of an oversized tee with a cap", position: "50% 20%" },
    ],
    details: [
      { src: "/images/fabric-black.jpg", alt: "Close-up of black textile with soft folds" },
      { src: "/images/label-1.jpg", alt: "Clothing tag resting on grey fabric" },
    ],
    fabric: {
      composition: "100% cotton jersey, garment-washed",
      weight: "Reference 220–260 gsm",
      finish: "Enzyme or pigment wash developed against a lab-dip reference",
      notes: "Faded colour, soft handle and subtle shrinkage are developed together during sampling.",
    },
    fit: {
      silhouette: "Relaxed oversized, dropped shoulder, slightly longer body",
      notes: ["Longer back hem option", "Wider sleeve with a softer opening", "Neck rib tuned for a worn-in look"],
      sizeRange: "XS–3XL, graded to your block",
      scale: 0.9,
    },
    construction: [
      "Self-fabric neck binding or rib, per reference",
      "Dropped shoulder seam with stabilising tape",
      "Sleeve hem single-needle or coverstitched",
      "Side seams pre-washed to settle shrinkage",
      "Hem turned and coverstitched, optional raw edge",
    ],
    customisation: {
      printing: ["Washed-in graphics with pigment-friendly inks", "Large back prints", "Water-based print approaches reviewed per artwork"],
      embroidery: ["Tonal chest embroidery", "Small hem embroidery"],
      labels: ["Woven neck label", "Printed inside-neck label", "Hem label"],
      other: ["Wash recipe development", "Custom care labels"],
    },
  },
  {
    slug: "heavyweight-pullover-hoodie",
    name: "Heavyweight Pullover Hoodie",
    category: "hoodies",
    garment: "hoodie",
    colour: "black",
    summary: "A substantial fleece-back hoodie with a full, structured hood.",
    overview:
      "A hoodie with presence. Thick fleece-back jersey, a double-layer hood that holds its shape and a kangaroo pocket cut deep enough to be useful.",
    story: {
      headline: "A hood should frame, not collapse.",
      body: "Hood shape, lining and drawcord placement set the whole attitude of a hoodie. We develop them as one system with the body so the garment sits right on the shoulders and falls clean at the front.",
    },
    layout: "immersive",
    images: [
      { src: "/images/hoodie-studio.jpg", alt: "Young man in a black pullover hoodie against a grey backdrop", position: "50% 25%" },
      { src: "/images/hoodie-back.jpg", alt: "Man in a black hoodie and trousers looking over his shoulder", position: "50% 35%" },
    ],
    details: [
      { src: "/images/fabric-fleece.jpg", alt: "Soft grey fleece fabric in close-up" },
      { src: "/images/stitch-1.jpg", alt: "Industrial sewing machine foot stitching fabric under warm light" },
    ],
    fabric: {
      composition: "Cotton-rich fleece-back jersey",
      weight: "Reference 380–450 gsm",
      finish: "Brushed interior; pre-shrunk treatment agreed in sampling",
      notes: "Heavier and lighter bases can be reviewed to change drape and warmth.",
    },
    fit: {
      silhouette: "Boxy, slightly cropped body with a roomy sleeve",
      notes: ["Double-layer hood with generous opening", "Kangaroo pocket with angled entries", "Rib cuffs and hem tuned to the body width"],
      sizeRange: "XS–3XL, graded to your block",
      scale: 0.7,
    },
    construction: [
      "Double-layer hood with centre seam and eyelets",
      "Set-in or dropped sleeve with reinforced shoulder seam",
      "Rib cuffs, joined with a flat, even seam",
      "Kangaroo pocket, bar-tacked at the stress points",
      "Rib hem, matched to the cuffs in yarn and tension",
    ],
    customisation: {
      printing: ["Chest and back screen print", "Sleeve prints", "Puff print and other raised treatments reviewed per artwork"],
      embroidery: ["Chest and sleeve embroidery", "Large back embroidery reviewed per artwork"],
      labels: ["Woven neck label", "Hem label on the rib", "Printed inner-neck label"],
      other: ["Custom drawcords and aglets", "Custom eyelets", "Custom hang tags"],
    },
  },
  {
    slug: "oversized-dropped-hoodie",
    name: "Oversized Dropped Hoodie",
    category: "hoodies",
    garment: "hoodie",
    colour: "charcoal",
    summary: "An exaggerated silhouette with a low shoulder and extended sleeve.",
    overview:
      "A deliberately large hoodie. The shoulder drops, the sleeve runs long and the hem breaks over the hip — proportion first, decoration second.",
    story: {
      headline: "Oversized is a proportion, not a size.",
      body: "Making a garment big is easy. Making it look intentionally big takes pattern work: where the shoulder lands, how the sleeve stacks, how the hem sits. That is the part we develop with you.",
    },
    layout: "split",
    images: [
      { src: "/images/hoodie-editorial.jpg", alt: "Black and white portrait of a woman in an oversized black hoodie with sunglasses", position: "50% 30%" },
      { src: "/images/hoodie-urban.jpg", alt: "Person in a black hoodie beside a graffiti covered wall", position: "50% 40%" },
    ],
    details: [
      { src: "/images/fabric-black.jpg", alt: "Black textile with soft draped folds" },
      { src: "/images/embroidery.jpg", alt: "Hands embroidering a word onto white cloth" },
    ],
    fabric: {
      composition: "Cotton-rich French terry or fleece",
      weight: "Reference 360–420 gsm",
      finish: "Garment wash optional for a softer face",
      notes: "A balanced weight keeps the oversized volume structured rather than limp.",
    },
    fit: {
      silhouette: "Oversized body, dropped shoulder, extended sleeve",
      notes: ["Sleeve length can run over the knuckle", "Hem sits over the hip", "Wide hood opening"],
      sizeRange: "XS–3XL, graded to your block",
      scale: 1,
    },
    construction: [
      "Wide hood with a slightly taller crown",
      "Low shoulder seam with stabilising tape",
      "Extended sleeve with a stacking rib cuff",
      "Deep kangaroo pocket with reinforced entries",
      "Wide rib hem for a settled, blouson drop",
    ],
    customisation: {
      printing: ["Large-format front and back prints", "Oversized sleeve graphics", "Distressed and washed-in print effects reviewed per artwork"],
      embroidery: ["Chest and shoulder embroidery", "Back-neck embroidery"],
      labels: ["Woven neck label", "Sleeve flag label", "Hem label"],
      other: ["Custom drawcords", "Packaging with your artwork"],
    },
  },
  {
    slug: "french-terry-crewneck",
    name: "French Terry Crewneck",
    category: "sweatshirts",
    garment: "sweatshirt",
    colour: "bone",
    summary: "A clean-faced terry crewneck with a relaxed, structured fit.",
    overview:
      "The everyday sweatshirt, done properly. A flat face for clean branding, a looped interior for comfort, and a rib collar that keeps its shape.",
    story: {
      headline: "Quiet garments carry branding best.",
      body: "A plain crewneck is a canvas. We keep the silhouette restrained so embroidery, print and labels can do the talking — and so the garment still looks right after a hundred washes.",
    },
    layout: "editorial",
    images: [
      { src: "/images/sweat-4.jpg", alt: "Close crop of a woman in a cream sweatshirt in soft light", position: "50% 40%" },
      { src: "/images/sweat-1.jpg", alt: "Beige crewneck sweatshirt with tags on a warm background", position: "50% 50%" },
    ],
    details: [
      { src: "/images/fabric-cotton.jpg", alt: "Macro view of knit cotton fabric" },
      { src: "/images/label-1.jpg", alt: "Garment tag on textured grey fabric" },
    ],
    fabric: {
      composition: "100% cotton French terry",
      weight: "Reference 320–380 gsm",
      finish: "Peached or clean-faced finish discussed in sampling",
      notes: "Looped back for breathability; flat face for crisp print and embroidery.",
    },
    fit: {
      silhouette: "Relaxed with a slight drop at the shoulder",
      notes: ["Rib collar width matched to neck opening", "Body length to hip", "Sleeve length tuned to the cuff"],
      sizeRange: "XS–3XL, graded to your block",
      scale: 0.6,
    },
    construction: [
      "Rib crew collar with V insert and neck tape",
      "Set-in sleeve with taped shoulder seam",
      "Rib cuffs joined flat",
      "Side seams cut-and-sewn for a balanced hang",
      "Rib hem matched to cuff yarn and width",
    ],
    customisation: {
      printing: ["Chest and back screen prints", "Sleeve prints"],
      embroidery: ["Left-chest embroidery", "Centre-chest embroidery", "Sleeve embroidery"],
      labels: ["Woven neck label", "Hem label", "Printed inside-neck label"],
      other: ["Custom hang tags", "Folded and packed presentation"],
    },
  },
  {
    slug: "brushed-fleece-sweatshirt",
    name: "Brushed Fleece Sweatshirt",
    category: "sweatshirts",
    garment: "sweatshirt",
    colour: "grey",
    summary: "A soft, heavy sweatshirt with a brushed interior and clean lines.",
    overview:
      "Brushed on the inside for warmth and weight, flat on the outside for a refined face. A sweatshirt designed for cold seasons and statement colourways.",
    story: {
      headline: "Warmth you can see in the drape.",
      body: "Heavier fleece hangs differently — straighter, quieter, more architectural. We pattern for it, so the garment looks as good on a rail as it does on a body.",
    },
    layout: "immersive",
    images: [
      { src: "/images/sweat-2.jpg", alt: "Man in a beige sweatshirt and cap seated in a café", position: "50% 40%" },
      { src: "/images/sweat-3.jpg", alt: "Neutral sweatshirt with a tag on a warm background", position: "50% 60%" },
    ],
    details: [
      { src: "/images/fabric-fleece.jpg", alt: "Brushed fleece fabric folds in soft light" },
      { src: "/images/stitch-3.jpg", alt: "Hands guiding fabric through a sewing machine" },
    ],
    fabric: {
      composition: "Cotton-rich brushed fleece",
      weight: "Reference 400–460 gsm",
      finish: "Brushed interior, bio-polish optional",
      notes: "Heavier fleece takes embroidery well; stitch density is reviewed per artwork.",
    },
    fit: {
      silhouette: "Straight body with a modest drop shoulder",
      notes: ["Straighter sleeve for a heavy fabric", "Rib collar slightly wider", "Hem sits at the hip"],
      sizeRange: "XS–3XL, graded to your block",
      scale: 0.65,
    },
    construction: [
      "Wide rib collar with neck tape",
      "Taped shoulder seam for stability in heavy fabric",
      "Rib cuffs joined with a flat seam",
      "Side seams pressed and topstitched to order",
      "Deep rib hem, matched in tension",
    ],
    customisation: {
      printing: ["Chest and back print", "Sleeve print"],
      embroidery: ["Centre-chest embroidery", "Tonal sleeve embroidery"],
      labels: ["Woven neck label", "Printed inner label", "Hem label"],
      other: ["Garment dye development", "Custom packaging"],
    },
  },
  {
    slug: "wide-leg-jogger",
    name: "Wide-Leg Jogger",
    category: "joggers",
    garment: "joggers",
    colour: "charcoal",
    summary: "A full, straight leg with a ribbed cuff and a drawcord waist.",
    overview:
      "Volume through the leg, control at the ankle. A jogger that reads as trousers from a distance and loungewear up close.",
    story: {
      headline: "The leg line is the whole garment.",
      body: "A wide jogger only works if the fall is right. We refine the leg width, rise and cuff proportion in sampling until the silhouette sits where you intended it to.",
    },
    layout: "split",
    images: [
      { src: "/images/joggers-1.jpg", alt: "Monochrome full-length portrait of a model in a tracksuit", position: "50% 60%" },
      { src: "/images/joggers-4.jpg", alt: "Woman in a dark jacket and grey joggers beneath a modern structure at dusk", position: "50% 55%" },
    ],
    details: [
      { src: "/images/fabric-black.jpg", alt: "Dark soft textile in close-up" },
      { src: "/images/stitch-2.jpg", alt: "Needle stitching dark fabric" },
    ],
    fabric: {
      composition: "Cotton-rich French terry",
      weight: "Reference 340–400 gsm",
      finish: "Soft face, pre-shrunk treatment agreed in sampling",
      notes: "Mid-to-heavy terry keeps the wide leg falling straight.",
    },
    fit: {
      silhouette: "High-ish rise, wide straight leg, ribbed cuff",
      notes: ["Leg width developed against your reference", "Cuff width and rib tension set in sampling", "Elastic waist with internal drawcord"],
      sizeRange: "XS–3XL, graded to your block",
      scale: 0.9,
    },
    construction: [
      "Rib or self-fabric waistband with drawcord and eyelets",
      "On-seam or slanted side pockets with bartacks",
      "Gusseted or double-stitched crotch seam for strain",
      "Inseam and outseam topstitched where specified",
      "Rib cuff attached flat, matched to waist rib",
    ],
    customisation: {
      printing: ["Thigh and leg screen prints", "Back pocket prints"],
      embroidery: ["Thigh embroidery", "Hem and cuff embroidery"],
      labels: ["Waistband woven label", "Back-pocket label", "Hem flag label"],
      other: ["Custom drawcords and aglets", "Custom eyelets"],
    },
  },
  {
    slug: "cuffed-tapered-jogger",
    name: "Cuffed Tapered Jogger",
    category: "joggers",
    garment: "joggers",
    colour: "grey",
    summary: "A classic tapered jogger with a tidy cuff and a clean waist.",
    overview:
      "The versatile jogger: relaxed through the thigh, narrowing to a fitted cuff. A reliable base for a core range.",
    story: {
      headline: "Core pieces earn their place.",
      body: "A tapered jogger is the staple most collections lean on. We focus on details that read at a glance — waistband, pocket entry, cuff — so the basics feel considered.",
    },
    layout: "editorial",
    images: [
      { src: "/images/joggers-2.jpg", alt: "Grey joggers with a drawstring on a white background", position: "50% 55%" },
      { src: "/images/joggers-3.jpg", alt: "Grey joggers with side stripes seen from the side", position: "50% 55%" },
    ],
    details: [
      { src: "/images/fabric-cotton.jpg", alt: "Grey knit cotton fabric macro" },
      { src: "/images/stitch-1.jpg", alt: "Machine stitching in warm light" },
    ],
    fabric: {
      composition: "Cotton-rich French terry or fleece",
      weight: "Reference 320–380 gsm",
      finish: "Pre-shrunk; peach or brushed finishes reviewed in sampling",
      notes: "A forgiving, all-season weight for core ranges.",
    },
    fit: {
      silhouette: "Relaxed thigh, tapered leg, rib cuff",
      notes: ["Drawcord waist with elastic", "Slight taper from knee to cuff", "Inseam length set per size run"],
      sizeRange: "XS–3XL, graded to your block",
      scale: 0.55,
    },
    construction: [
      "Elastic waistband with internal drawcord",
      "Slanted pockets with reinforced entries",
      "Crotch seam reinforced and topstitched",
      "Inseam and outseam finished with overlock",
      "Rib cuff attached flat and matched to waistband",
    ],
    customisation: {
      printing: ["Leg and thigh screen print", "Side-seam stripe print"],
      embroidery: ["Hip or thigh embroidery"],
      labels: ["Woven waistband label", "Printed inside label", "Hem flag label"],
      other: ["Custom drawcords", "Custom hang tags"],
    },
  },
  {
    slug: "custom-cut-and-sew",
    name: "Custom Cut & Sew Garment",
    category: "custom-garments",
    garment: null,
    colour: "olive",
    summary: "A garment built from your sketch, pattern or reference sample.",
    overview:
      "For ideas that don't fit a standard block. Bring a tech pack, a sketch or a reference garment, and we develop it through patterning, sampling and refinement.",
    story: {
      headline: "Start from the idea, not the template.",
      body: "Custom development begins with questions: what is the garment for, how should it move, what should it feel like? Patterning, fabric and construction follow the answers.",
    },
    layout: "immersive",
    images: [
      { src: "/images/pattern-1.jpg", alt: "Pattern pieces, scissors and measuring tools on a dark worktable", position: "50% 50%" },
      { src: "/images/pattern-2.jpg", alt: "Hands cutting black fabric along a drawn line", position: "50% 50%" },
    ],
    details: [
      { src: "/images/stitch-3.jpg", alt: "Hands guiding fabric through a sewing machine" },
      { src: "/images/stitch-2.jpg", alt: "Needle stitching dark fabric in close-up" },
    ],
    fabric: {
      composition: "To be specified with your brief",
      weight: "Defined per garment",
      finish: "Reviewed during development",
      notes: "Bring a swatch, a composition target, or a reference garment — feasibility is reviewed against the brief.",
    },
    fit: {
      silhouette: "Defined by your sketch, block or reference sample",
      notes: ["Patterns developed or adapted from your files", "Fit reviewed across sample rounds", "Grade rules agreed before production"],
      sizeRange: "Agreed per project",
      scale: 0.5,
    },
    construction: [
      "Construction methods selected for the fabric and silhouette",
      "Seam types agreed in sampling",
      "Reinforcements placed at stress points",
      "Finishes matched to the intended handle",
      "Details documented in the final specification",
    ],
    customisation: {
      printing: ["Screen print", "Placement prints per pattern piece"],
      embroidery: ["Embroidery at any agreed placement"],
      labels: ["Custom woven and printed labels"],
      other: ["Custom trims", "Custom packaging"],
    },
  },
  {
    slug: "custom-trims-and-labelling",
    name: "Custom Trims & Labelling",
    category: "custom-garments",
    garment: null,
    colour: "burgundy",
    summary: "Labels, trims and finishing details that carry your brand identity.",
    overview:
      "The smallest details make a garment feel like a brand. Woven labels, printed neck labels, hang tags, drawcords and packaging — developed alongside the garments they belong to.",
    story: {
      headline: "Where the brand is read up close.",
      body: "A neck label or a hem flag is often the first place a customer looks. We help translate your identity into woven, printed and stitched details that feel deliberate.",
    },
    layout: "split",
    images: [
      { src: "/images/label-1.jpg", alt: "Clothing tag on grey textured fabric", position: "50% 50%" },
      { src: "/images/label-2.jpg", alt: "Blank white label sewn inside a denim collar", position: "50% 50%" },
    ],
    details: [
      { src: "/images/embroidery.jpg", alt: "Hands embroidering a word onto cloth" },
      { src: "/images/pack-2.jpg", alt: "Folded garment packed in a cardboard box" },
    ],
    fabric: {
      composition: "Label and trim materials selected per brief",
      weight: "Not applicable",
      finish: "Edge finishes and backings reviewed per label type",
      notes: "Woven, printed and heat-applied options are reviewed against your artwork and the garment fabric.",
    },
    fit: {
      silhouette: "Applied to any KORVEN garment or your own",
      notes: ["Placement agreed per garment", "Sizes and care content supplied by you", "Packaging dimensions per garment type"],
      sizeRange: "Agreed per project",
      scale: 0.4,
    },
    construction: [
      "Neck label stitched and taped for comfort",
      "Hem flag labels sewn into side seams",
      "Care and size labels placed per your content",
      "Hang tags attached with agreed fastening",
      "Packaging developed to your brand direction",
    ],
    customisation: {
      printing: ["Printed neck labels", "Heat-applied care and size marks"],
      embroidery: ["Embroidered patches and badges"],
      labels: ["Woven neck labels", "Hem flag labels", "Waistband labels"],
      other: ["Hang tags", "Tissue and mailer packaging", "Custom drawcords"],
    },
  },
];

export function categoryName(id: CategoryId) {
  return CATEGORIES.find((c) => c.id === id)?.name ?? id;
}
