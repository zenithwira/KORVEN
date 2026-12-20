import type { Metadata } from "next";
import Link from "next/link";
import { Photo } from "@/components/ui/Photo";
import { LinkButton } from "@/components/ui/Button";
import { ProductCatalogue } from "@/components/products/ProductCatalogue";
import { CATEGORIES, type CategoryId } from "@/data/products";
import { getProducts } from "@/lib/cms";

export const metadata: Metadata = {
  title: "Products",
  description: "Browse KORVEN's garment library: oversized T-shirts, hoodies, sweatshirts, joggers and custom garments, developed to your brief.",
  alternates: { canonical: "/products" },
};

export default async function ProductsPage({ searchParams }: { searchParams: Promise<{ category?: string }> }) {
  const { category } = await searchParams;
  const initial = (CATEGORIES.some((c) => c.id === category) ? category : "all") as CategoryId | "all";
  const products = await getProducts();

  return (
    <>
      <section className="relative bg-carbon pt-32 pb-20 lg:pt-44 lg:pb-28">
        <div className="mx-auto max-w-[1600px] px-5 sm:px-8 lg:px-12">
          <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
            <h1 className="display display-lg lg:col-span-8">
              Garments, <br />
              developed to <br className="hidden sm:block" />
              your <span className="serif-em text-earth">brief.</span>
            </h1>
            <div className="enter lg:col-span-4" style={{ ["--d" as string]: "0.3s" }}>
              <p className="max-w-sm text-lg text-bone/75">Every garment here is a starting point. Adjust the fabric, fit, branding and details — or begin from an open brief.</p>
              <LinkButton href="/configurator" variant="line-bone" className="mt-6">
                Open the configurator
              </LinkButton>
            </div>
          </div>

          <ul className="mt-14 hidden grid-cols-5 gap-3 pb-0 md:grid lg:mt-20">
            {CATEGORIES.map((c, i) => (
              <li key={c.id}>
                <Link href={`/products?category=${c.id}`} className="photo-hover group block">
                  <Photo src={c.cover.src} alt={c.cover.alt} ratio="3 / 4" position={c.cover.position} delay={i * 0.07} sizes="20vw" />
                  <p className="label mt-3 pb-1 text-bone/80 transition-colors group-hover:text-bone">{c.name}</p>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="bg-bone pb-24 text-carbon lg:pb-36">
        <div className="mx-auto max-w-[1600px] px-5 sm:px-8 lg:px-12">
          <ProductCatalogue key={initial} products={products} initialCategory={initial} />
        </div>
      </section>

      <section className="bg-carbon py-20 lg:py-28">
        <div className="mx-auto flex max-w-[1600px] flex-col items-start justify-between gap-8 px-5 sm:px-8 lg:flex-row lg:items-center lg:px-12">
          <p className="display display-md max-w-2xl">Don&apos;t see the garment you have in mind?</p>
          <div className="flex flex-col gap-3 sm:flex-row">
            <LinkButton href="/contact" variant="bone">
              Start a project
            </LinkButton>
            <LinkButton href="/private-label" variant="line-bone">
              Private label
            </LinkButton>
          </div>
        </div>
      </section>
    </>
  );
}
