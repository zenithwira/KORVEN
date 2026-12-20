import Link from "next/link";
import { Photo } from "@/components/ui/Photo";
import { categoryName, type Product } from "@/data/products";
import { cn } from "@/lib/cn";

export function configureHref(p: Product) {
  return p.garment ? `/configurator?garment=${p.garment}&colour=${p.colour}` : "/configurator";
}
export function requestHref(p: Product) {
  return `/contact?product=${encodeURIComponent(p.slug)}&category=${encodeURIComponent(categoryName(p.category))}`;
}

export function ProductCard({
  product,
  tone = "light",
  priority,
  compact,
}: {
  product: Product;
  tone?: "light" | "dark";
  priority?: boolean;
  compact?: boolean;
}) {
  const img = product.images[0];
  const dark = tone === "dark";
  return (
    <article className="group flex h-full flex-col">
      <Link href={`/products/${product.slug}`} className="photo-hover relative block" aria-label={`${product.name} — view details`}>
        <Photo
          src={img.src}
          alt={img.alt}
          ratio="4 / 5"
          position={img.position}
          raw={img.raw}
          reveal={false}
          priority={priority}
          sizes="(min-width: 1280px) 30vw, (min-width: 640px) 46vw, 100vw"
        />
        {product.images[1] && (
          <span className="pointer-events-none absolute inset-0 hidden opacity-0 transition-opacity duration-700 group-hover:opacity-100 md:block">
            <Photo
              src={product.images[1].src}
              alt=""
              ratio="4 / 5"
              position={product.images[1].position}
              raw={product.images[1].raw}
              reveal={false}
              sizes="(min-width: 1280px) 30vw, 46vw"
              className="h-full"
            />
          </span>
        )}
      </Link>
      <div className="flex flex-1 flex-col pt-5">
        <p className={cn("label", dark ? "text-ash" : "text-stone")}>{categoryName(product.category)}</p>
        <h3 className="display display-sm mt-2">
          <Link href={`/products/${product.slug}`} className="ulink">
            {product.name}
          </Link>
        </h3>
        <p className={cn("mt-2 text-sm", dark ? "text-bone/65" : "text-stone")}>{product.summary}</p>
      </div>
      {!compact && (
        <div className="mt-5 grid grid-cols-2 gap-2">
          <Link href={configureHref(product)} className={cn("btn btn-sm !px-3", dark ? "btn-line-bone" : "btn-line-carbon")}>
            Configure
          </Link>
          <Link href={requestHref(product)} className={cn("btn btn-sm !px-3", dark ? "btn-line-bone" : "btn-line-carbon")}>
            Request info
          </Link>
        </div>
      )}
    </article>
  );
}
