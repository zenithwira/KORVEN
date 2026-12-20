"use client";

import { useMemo, useState } from "react";
import { CATEGORIES, categoryName, type CategoryId, type Product } from "@/data/products";
import { ProductCard } from "./ProductCard";
import { cn } from "@/lib/cn";

export function ProductCatalogue({ products, initialCategory }: { products: Product[]; initialCategory: CategoryId | "all" }) {
  const [category, setCategory] = useState<CategoryId | "all">(initialCategory);
  const [query, setQuery] = useState("");

  const counts = useMemo(() => {
    const m: Record<string, number> = { all: products.length };
    for (const p of products) m[p.category] = (m[p.category] ?? 0) + 1;
    return m;
  }, [products]);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    return products.filter((p) => {
      if (category !== "all" && p.category !== category) return false;
      if (!q) return true;
      const hay = `${p.name} ${p.summary} ${categoryName(p.category)} ${p.fabric.composition} ${p.fit.silhouette}`.toLowerCase();
      return q.split(/\s+/).every((t) => hay.includes(t));
    });
  }, [products, category, query]);

  const tabs: { id: CategoryId | "all"; name: string }[] = [{ id: "all", name: "All garments" }, ...CATEGORIES.map((c) => ({ id: c.id, name: c.name }))];

  return (
    <div>
      <div className="sticky top-[72px] z-30 -mx-5 border-b border-carbon/20 bg-bone/95 px-5 backdrop-blur sm:-mx-8 sm:px-8 lg:-mx-12 lg:px-12">
        <div className="flex flex-col gap-0 lg:flex-row lg:items-center lg:justify-between">
          <div role="group" aria-label="Filter by category" className="no-scrollbar -mx-5 flex overflow-x-auto px-5 sm:mx-0 sm:px-0">
            {tabs.map((t) => (
              <button
                key={t.id}
                type="button"
                aria-pressed={category === t.id}
                onClick={() => setCategory(t.id)}
                className={cn(
                  "relative min-h-14 shrink-0 pr-6 text-left text-[0.8rem] font-semibold uppercase tracking-[0.12em] transition-colors lg:pr-8",
                  category === t.id ? "text-carbon" : "text-stone hover:text-carbon",
                )}
              >
                {t.name}
                <span className="ml-1.5 font-mono text-[0.7rem] font-normal opacity-70">{counts[t.id] ?? 0}</span>
                <span className={cn("absolute bottom-0 left-0 right-6 h-0.5 bg-carbon transition-transform duration-500 lg:right-8", category === t.id ? "scale-x-100" : "scale-x-0")} />
              </button>
            ))}
          </div>
          <div className="relative pb-3 lg:w-72 lg:pb-0">
            <label htmlFor="product-search" className="sr-only">
              Search products
            </label>
            <input
              id="product-search"
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search garments, fabrics, fits"
              className="field min-h-12 border-carbon/40 py-2 text-carbon"
              autoComplete="off"
            />
          </div>
        </div>
      </div>

      <p className="label mt-6 text-stone" aria-live="polite">
        {results.length} {results.length === 1 ? "garment" : "garments"}
        {category !== "all" ? ` in ${categoryName(category)}` : ""}
        {query.trim() ? ` matching “${query.trim()}”` : ""}
      </p>

      {results.length ? (
        <ul className="mt-8 grid gap-x-6 gap-y-14 sm:grid-cols-2 xl:grid-cols-3">
          {results.map((p, i) => (
            <li key={p.slug}>
              <ProductCard product={p} priority={i < 3} />
            </li>
          ))}
        </ul>
      ) : (
        <div className="mt-8 border border-dashed border-carbon/35 p-10 text-center sm:p-16">
          <h2 className="display display-md">Nothing matches that.</h2>
          <p className="mx-auto mt-4 max-w-md text-stone">
            Try a broader search, or tell us what you have in mind — custom garments are developed from an open brief.
          </p>
          <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
            <button
              type="button"
              className="btn btn-carbon"
              onClick={() => {
                setCategory("all");
                setQuery("");
              }}
            >
              Clear filters
            </button>
            <a href="/contact" className="btn btn-line-carbon">
              Start a project
            </a>
          </div>
        </div>
      )}
    </div>
  );
}
