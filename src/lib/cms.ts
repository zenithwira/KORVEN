import { CATEGORIES, PRODUCTS, type CategoryId, type Product, type ProductImage } from "@/data/products";
import { isGarmentId } from "@/components/configurator/data";

/**
 * Product content layer.
 *
 * With NEXT_PUBLIC_SANITY_PROJECT_ID (and optionally NEXT_PUBLIC_SANITY_DATASET /
 * SANITY_API_TOKEN for private datasets) the catalogue is read from Sanity over its
 * HTTP query API. Without credentials — or if Sanity is unreachable or empty — the
 * built-in dataset in src/data/products.ts is used, so the site always renders.
 * See SETUP.md and sanity/product.ts.
 */
const PROJECT = process.env.NEXT_PUBLIC_SANITY_PROJECT_ID;
const DATASET = process.env.NEXT_PUBLIC_SANITY_DATASET || "production";
const TOKEN = process.env.SANITY_API_TOKEN;

export const cmsConfigured = Boolean(PROJECT);

const QUERY = `*[_type == "product" && defined(slug.current)] | order(coalesce(order, 999) asc, name asc){
  name, "slug": slug.current, category, garment, colour, summary, overview,
  storyHeadline, storyBody, layout,
  "images": images[]{ "src": asset->url, alt },
  "details": detailImages[]{ "src": asset->url, alt },
  fabric, fit, construction, customisation
}`;

const CATEGORY_IDS = CATEGORIES.map((c) => c.id);

type Raw = Record<string, unknown>;
const arr = (v: unknown): string[] => (Array.isArray(v) ? v.filter((x): x is string => typeof x === "string") : []);
const str = (v: unknown, d = "") => (typeof v === "string" && v.trim() ? v : d);
const imgs = (v: unknown, name: string): ProductImage[] =>
  Array.isArray(v)
    ? v
        .filter((x): x is { src: string; alt?: string } => !!x && typeof (x as Raw).src === "string")
        .map((x) => ({ src: x.src + (x.src.includes("?") ? "" : "?auto=format&w=1600&q=80"), alt: x.alt || name, raw: true }))
    : [];

function mapProduct(r: Raw): Product | null {
  const slug = str(r.slug);
  const name = str(r.name);
  const category = str(r.category) as CategoryId;
  if (!slug || !name || !CATEGORY_IDS.includes(category)) return null;
  const base = PRODUCTS.find((p) => p.category === category) ?? PRODUCTS[0];
  const cover = CATEGORIES.find((c) => c.id === category)!.cover;
  const images = imgs(r.images, name);
  const fabric = (r.fabric ?? {}) as Raw;
  const fit = (r.fit ?? {}) as Raw;
  const cust = (r.customisation ?? {}) as Raw;
  const garment = str(r.garment);
  const layout = str(r.layout);
  return {
    slug,
    name,
    category,
    garment: isGarmentId(garment) ? garment : null,
    colour: str(r.colour, base.colour),
    summary: str(r.summary, base.summary),
    overview: str(r.overview, base.overview),
    story: { headline: str(r.storyHeadline, base.story.headline), body: str(r.storyBody, base.story.body) },
    layout: layout === "immersive" || layout === "editorial" || layout === "split" ? layout : "split",
    images: images.length ? images : [cover],
    details: imgs(r.details, name).length ? imgs(r.details, name) : base.details,
    fabric: {
      composition: str(fabric.composition, base.fabric.composition),
      weight: str(fabric.weight, base.fabric.weight),
      finish: str(fabric.finish, base.fabric.finish),
      notes: str(fabric.notes, base.fabric.notes),
    },
    fit: {
      silhouette: str(fit.silhouette, base.fit.silhouette),
      notes: arr(fit.notes).length ? arr(fit.notes) : base.fit.notes,
      sizeRange: str(fit.sizeRange, base.fit.sizeRange),
      scale: typeof fit.scale === "number" ? Math.max(0, Math.min(1, fit.scale)) : base.fit.scale,
    },
    construction: arr(r.construction).length ? arr(r.construction) : base.construction,
    customisation: {
      printing: arr(cust.printing).length ? arr(cust.printing) : base.customisation.printing,
      embroidery: arr(cust.embroidery).length ? arr(cust.embroidery) : base.customisation.embroidery,
      labels: arr(cust.labels).length ? arr(cust.labels) : base.customisation.labels,
      other: arr(cust.other).length ? arr(cust.other) : base.customisation.other,
    },
  };
}

async function fromSanity(): Promise<Product[] | null> {
  if (!PROJECT) return null;
  try {
    const url = `https://${PROJECT}.${TOKEN ? "api" : "apicdn"}.sanity.io/v2024-01-01/data/query/${DATASET}?query=${encodeURIComponent(QUERY)}`;
    const res = await fetch(url, {
      headers: TOKEN ? { Authorization: `Bearer ${TOKEN}` } : undefined,
      next: { revalidate: 60, tags: ["products"] },
      signal: AbortSignal.timeout(8000),
    });
    if (!res.ok) return null;
    const json = (await res.json()) as { result?: Raw[] };
    const list = (json.result ?? []).map(mapProduct).filter((p): p is Product => !!p);
    return list.length ? list : null;
  } catch {
    return null;
  }
}

export async function getProducts(): Promise<Product[]> {
  return (await fromSanity()) ?? PRODUCTS;
}

export async function getProduct(slug: string): Promise<Product | undefined> {
  return (await getProducts()).find((p) => p.slug === slug);
}

export async function getRelated(product: Product, count = 3): Promise<Product[]> {
  const all = (await getProducts()).filter((p) => p.slug !== product.slug);
  const same = all.filter((p) => p.category === product.category);
  const rest = all.filter((p) => p.category !== product.category);
  return [...same, ...rest].slice(0, count);
}
