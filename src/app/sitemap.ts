import type { MetadataRoute } from "next";
import { getProducts } from "@/lib/cms";
import { SITE } from "@/lib/site";

export const revalidate = 3600;

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const products = await getProducts();
  const paths = ["", "/products", "/manufacturing", "/private-label", "/configurator", "/about", "/contact", "/privacy", "/terms"];
  const now = new Date();
  return [
    ...paths.map((p) => ({ url: `${SITE.url}${p}`, lastModified: now, priority: p === "" ? 1 : p === "/privacy" || p === "/terms" ? 0.3 : 0.8 })),
    ...products.map((p) => ({ url: `${SITE.url}/products/${p.slug}`, lastModified: now, priority: 0.7 })),
  ];
}
