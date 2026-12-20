import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { GarmentPreview } from "@/components/configurator/GarmentPreview";
import { CALLOUTS } from "@/components/configurator/data";
import { ProductCard, configureHref, requestHref } from "@/components/products/ProductCard";
import { LinkButton } from "@/components/ui/Button";
import { Photo } from "@/components/ui/Photo";
import { Reveal } from "@/components/ui/Reveal";
import { SPEC_NOTE, categoryName, type Product } from "@/data/products";
import { getProduct, getProducts, getRelated } from "@/lib/cms";

export async function generateStaticParams() {
  const all = await getProducts();
  return all.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const p = await getProduct(slug);
  if (!p) return { title: "Product not found" };
  return {
    title: p.name,
    description: `${p.summary} ${p.overview}`.slice(0, 300),
    alternates: { canonical: `/products/${p.slug}` },
    openGraph: { title: `${p.name} — KORVEN`, description: p.summary, images: [{ url: p.images[0].src }] },
  };
}

function Actions({ p, tone = "dark" }: { p: Product; tone?: "dark" | "light" }) {
  return (
    <div className="flex flex-col gap-3 sm:flex-row">
      <LinkButton href={configureHref(p)} variant={tone === "dark" ? "bone" : "carbon"}>
        Configure this garment
      </LinkButton>
      <LinkButton href={requestHref(p)} variant={tone === "dark" ? "line-bone" : "line-carbon"}>
        Request information
      </LinkButton>
    </div>
  );
}

function Crumbs({ p }: { p: Product }) {
  return (
    <nav aria-label="Breadcrumb" className="label text-bone/70">
      <ol className="flex flex-wrap items-center gap-2">
        <li>
          <Link href="/products" className="ulink">
            Products
          </Link>
        </li>
        <li aria-hidden="true">/</li>
        <li>
          <Link href={`/products?category=${p.category}`} className="ulink">
            {categoryName(p.category)}
          </Link>
        </li>
      </ol>
    </nav>
  );
}

function Flat({ p, view }: { p: Product; view: "front" | "back" }) {
  if (!p.garment) return null;
  return (
    <figure className="hairlines-dark relative flex aspect-[4/5] items-center justify-center bg-[#2a2a27] p-6">
      <GarmentPreview garment={p.garment} colour={p.colour} view={view} className="h-full w-auto drop-shadow-[0_24px_30px_rgba(0,0,0,.35)]" title={`${p.name} technical flat, ${view} view`} />
      <figcaption className="label absolute bottom-3 left-4 text-bone/75">Technical flat — {view}</figcaption>
    </figure>
  );
}

export default async function ProductPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const p = await getProduct(slug);
  if (!p) notFound();
  const related = await getRelated(p, 3);
  const [a, b] = p.images;
  const callouts = p.garment ? CALLOUTS[p.garment] : [];

  return (
    <>
      {/* ───────── Hero (three compositions) ───────── */}
      {p.layout === "immersive" && (
        <section className="relative isolate flex min-h-[92svh] items-end overflow-hidden bg-carbon">
          <div className="hero-image absolute inset-0 -z-10">
            <Photo src={a.src} alt={a.alt} ratio="auto" reveal={false} priority raw={a.raw} position={a.position} sizes="100vw" className="h-full !aspect-auto" />
          </div>
          <div className="absolute inset-0 -z-10 bg-gradient-to-t from-carbon via-carbon/40 to-carbon/20" />
          <div className="mx-auto w-full max-w-[1600px] px-5 pb-12 pt-40 sm:px-8 lg:px-12 lg:pb-20">
            <Crumbs p={p} />
            <h1 className="display display-xl mt-6 max-w-5xl !text-[clamp(1.8rem,8.4vw,8rem)]">{p.name}</h1>
            <div className="mt-8 grid gap-8 lg:grid-cols-12 lg:items-end">
              <p className="max-w-xl text-lg text-bone/85 lg:col-span-6">{p.summary}</p>
              <div className="lg:col-span-6 lg:flex lg:justify-end">
                <Actions p={p} />
              </div>
            </div>
          </div>
        </section>
      )}

      {p.layout === "split" && (
        <section className="bg-carbon pt-28 lg:pt-32">
          <div className="mx-auto grid max-w-[1600px] gap-10 px-5 pb-20 sm:px-8 lg:grid-cols-12 lg:gap-14 lg:px-12">
            <div className="grid gap-3 sm:grid-cols-2 lg:col-span-7">
              <Photo src={a.src} alt={a.alt} ratio="3 / 4" position={a.position} raw={a.raw} priority reveal={false} sizes="(min-width: 1024px) 30vw, 50vw" className="sm:col-span-1" />
              {b && <Photo src={b.src} alt={b.alt} ratio="3 / 4" position={b.position} raw={b.raw} delay={0.15} sizes="(min-width: 1024px) 30vw, 50vw" className="sm:mt-16" />}
            </div>
            <div className="lg:col-span-5 lg:pt-10">
              <div className="lg:sticky lg:top-28">
                <Crumbs p={p} />
                <h1 className="display display-lg mt-6 !text-[clamp(2.2rem,5vw,4.6rem)]">{p.name}</h1>
                <p className="mt-6 max-w-md text-lg text-bone/80">{p.overview}</p>
                <dl className="mt-8 grid grid-cols-2 gap-px bg-bone/15">
                  {[
                    ["Fabric", p.fabric.composition],
                    ["Reference weight", p.fabric.weight.replace("Reference ", "")],
                    ["Silhouette", p.fit.silhouette],
                    ["Sizing", p.fit.sizeRange],
                  ].map(([k, v]) => (
                    <div key={k} className="bg-carbon p-4">
                      <dt className="label text-ash">{k}</dt>
                      <dd className="mt-1 text-sm">{v}</dd>
                    </div>
                  ))}
                </dl>
                <div className="mt-8">
                  <Actions p={p} />
                </div>
              </div>
            </div>
          </div>
        </section>
      )}

      {p.layout === "editorial" && (
        <section className="relative overflow-hidden bg-carbon pt-32 lg:pt-40">
          <div className="mx-auto max-w-[1600px] px-5 sm:px-8 lg:px-12">
            <Crumbs p={p} />
            <h1 className="display display-xl mt-6 !text-[clamp(1.8rem,8.4vw,8.5rem)]">{p.name}</h1>
            <div className="mt-12 grid gap-8 pb-20 lg:grid-cols-12 lg:gap-12">
              <div className="order-2 flex flex-col justify-between gap-10 lg:order-1 lg:col-span-4">
                <div>
                  <p className="text-lg text-bone/80">{p.overview}</p>
                  <p className="label mt-6 text-ash">{categoryName(p.category)}</p>
                </div>
                <Actions p={p} />
              </div>
              <div className="order-1 lg:order-2 lg:col-span-5 lg:col-start-6">
                <Photo src={a.src} alt={a.alt} ratio="4 / 5" position={a.position} raw={a.raw} priority reveal={false} sizes="(min-width: 1024px) 42vw, 100vw" />
              </div>
              {b && (
                <div className="order-3 hidden lg:col-span-2 lg:block lg:self-end">
                  <Photo src={b.src} alt={b.alt} ratio="3 / 4" position={b.position} raw={b.raw} delay={0.2} sizes="16vw" />
                </div>
              )}
            </div>
          </div>
        </section>
      )}

      {/* ───────── Views & details ───────── */}
      <section className="bg-bone-2 text-carbon">
        <div className="mx-auto max-w-[1600px] px-5 py-20 sm:px-8 lg:px-12 lg:py-28">
          <Reveal>
            <h2 className="display display-md max-w-xl">Front, back &amp; detail.</h2>
          </Reveal>
          <div className="mt-10 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {p.garment && (
              <>
                <Reveal variant="fade">
                  <Flat p={p} view="front" />
                </Reveal>
                <Reveal variant="fade" delay={0.1}>
                  <Flat p={p} view="back" />
                </Reveal>
              </>
            )}
            {p.details.map((d, i) => (
              <Photo key={d.src} src={d.src} alt={d.alt} ratio="4 / 5" position={d.position} raw={d.raw} delay={0.1 * (i + 2)} sizes="(min-width: 1024px) 24vw, 50vw" />
            ))}
            {!p.garment && b && <Photo src={b.src} alt={b.alt} ratio="4 / 5" position={b.position} raw={b.raw} delay={0.3} sizes="(min-width: 1024px) 24vw, 50vw" />}
          </div>
        </div>
      </section>

      {/* ───────── Story ───────── */}
      <section className="bg-carbon">
        <div className="mx-auto grid max-w-[1600px] gap-10 px-5 py-24 sm:px-8 lg:grid-cols-12 lg:px-12 lg:py-36">
          <Reveal className="lg:col-span-7">
            <p className="display display-lg !text-[clamp(1.9rem,4.8vw,4.4rem)]">{p.story.headline}</p>
          </Reveal>
          <Reveal delay={0.12} className="lg:col-span-4 lg:col-start-9 lg:pt-4">
            <p className="text-lg text-bone/75">{p.story.body}</p>
          </Reveal>
        </div>
      </section>

      {/* ───────── Construction ───────── */}
      <section className="bg-bone text-carbon">
        <div className="mx-auto grid max-w-[1600px] gap-12 px-5 py-24 sm:px-8 lg:grid-cols-12 lg:gap-16 lg:px-12 lg:py-32">
          {p.garment ? (
            <Reveal variant="fade" className="lg:col-span-5">
              <div className="hairlines-dark relative mx-auto aspect-[5/6] w-full max-w-md bg-[#2a2a27]">
                <div className="absolute inset-[6%]">
                  <GarmentPreview garment={p.garment} colour={p.colour} view="front" className="h-full w-full" title={`${p.name} construction diagram`} />
                  {callouts.slice(0, p.construction.length).map((c, i) => (
                    <span
                      key={i}
                      aria-hidden="true"
                      className="absolute flex h-7 w-7 -translate-x-1/2 -translate-y-1/2 items-center justify-center border border-bone bg-carbon font-mono text-xs text-bone"
                      style={{ left: `${(c.x / 400) * 100}%`, top: `${(c.y / 480) * 100}%` }}
                    >
                      {i + 1}
                    </span>
                  ))}
                </div>
              </div>
            </Reveal>
          ) : (
            <Photo src={p.details[0].src} alt={p.details[0].alt} ratio="4 / 5" raw={p.details[0].raw} className="lg:col-span-5" sizes="(min-width: 1024px) 40vw, 100vw" />
          )}
          <div className="lg:col-span-7">
            <Reveal>
              <h2 className="display display-md">Construction</h2>
            </Reveal>
            <ol className="mt-8 border-t border-carbon/25">
              {p.construction.map((c, i) => (
                <Reveal as="li" key={i} delay={i * 0.06} className="grid grid-cols-[2.5rem_1fr] gap-4 border-b border-carbon/25 py-5">
                  <span className="font-mono text-sm text-earth-deep">{String(i + 1).padStart(2, "0")}</span>
                  <span>{c}</span>
                </Reveal>
              ))}
            </ol>
          </div>
        </div>
      </section>

      {/* ───────── Fabric & fit ───────── */}
      <section className="bg-carbon">
        <div className="mx-auto grid max-w-[1600px] gap-16 px-5 py-24 sm:px-8 lg:grid-cols-2 lg:gap-24 lg:px-12 lg:py-32">
          <div>
            <h2 className="display display-md">Fabric</h2>
            <dl className="mt-8 border-t border-bone/20">
              {[
                ["Composition", p.fabric.composition],
                ["Weight", p.fabric.weight],
                ["Finish", p.fabric.finish],
              ].map(([k, v]) => (
                <div key={k} className="grid gap-1 border-b border-bone/20 py-4 sm:grid-cols-[10rem_1fr]">
                  <dt className="label text-ash">{k}</dt>
                  <dd>{v}</dd>
                </div>
              ))}
            </dl>
            <p className="mt-6 text-bone/75">{p.fabric.notes}</p>
            <p className="mt-6 border-l border-earth pl-4 text-sm text-ash">{SPEC_NOTE}</p>
          </div>

          <div>
            <h2 className="display display-md">Fit</h2>
            <p className="mt-8 text-lg">{p.fit.silhouette}</p>
            <div className="mt-8" role="img" aria-label={`Fit scale: ${Math.round(p.fit.scale * 100)} percent towards oversized`}>
              <div className="relative h-px bg-bone/40">
                <span className="absolute -top-2 h-4 w-4 -translate-x-1/2 rotate-45 bg-earth" style={{ left: `${p.fit.scale * 100}%` }} />
                {[0, 25, 50, 75, 100].map((t) => (
                  <span key={t} className="absolute top-0 h-2 w-px bg-bone/40" style={{ left: `${t}%` }} />
                ))}
              </div>
              <div className="label mt-4 flex justify-between text-ash">
                <span>Regular</span>
                <span>Relaxed</span>
                <span>Oversized</span>
              </div>
            </div>
            <ul className="mt-8 space-y-3">
              {p.fit.notes.map((n) => (
                <li key={n} className="flex gap-3 text-bone/80">
                  <span aria-hidden="true" className="mt-2.5 h-px w-4 shrink-0 bg-earth" />
                  {n}
                </li>
              ))}
            </ul>
            <p className="label mt-8 text-ash">Size range — {p.fit.sizeRange}</p>
          </div>
        </div>
      </section>

      {/* ───────── Customisation ───────── */}
      <section className="bg-bone-2 text-carbon">
        <div className="mx-auto max-w-[1600px] px-5 py-24 sm:px-8 lg:px-12 lg:py-32">
          <Reveal>
            <h2 className="display display-lg !text-[clamp(2rem,5vw,4.5rem)]">
              Make it <span className="serif-em text-earth-deep">yours.</span>
            </h2>
          </Reveal>
          <div className="mt-14 grid gap-px border border-carbon/25 bg-carbon/25 sm:grid-cols-2 lg:grid-cols-4">
            {(
              [
                ["Printing options", p.customisation.printing],
                ["Embroidery options", p.customisation.embroidery],
                ["Label options", p.customisation.labels],
                ["Further details", p.customisation.other],
              ] as const
            ).map(([t, list]) => (
              <div key={t} className="bg-bone-2 p-6 lg:p-8">
                <h3 className="display display-sm">{t}</h3>
                <ul className="mt-5 space-y-3 text-stone">
                  {list.map((x) => (
                    <li key={x} className="flex gap-3">
                      <span aria-hidden="true" className="mt-2.5 h-px w-3 shrink-0 bg-carbon" />
                      {x}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ───────── CTA ───────── */}
      <section className="bg-carbon">
        <div className="mx-auto flex max-w-[1600px] flex-col gap-10 px-5 py-20 sm:px-8 lg:flex-row lg:items-center lg:justify-between lg:px-12 lg:py-28">
          <div>
            <h2 className="display display-md max-w-xl">Take the {p.name} further.</h2>
            <p className="mt-4 max-w-md text-bone/70">Build it in the configurator, or send us a note and we&apos;ll respond with questions and options.</p>
          </div>
          <Actions p={p} />
        </div>
      </section>

      {/* ───────── Related ───────── */}
      <section className="bg-bone text-carbon">
        <div className="mx-auto max-w-[1600px] px-5 py-24 sm:px-8 lg:px-12 lg:py-32">
          <div className="flex items-end justify-between gap-6">
            <h2 className="display display-md">Related garments</h2>
            <Link href="/products" className="ulink label hidden py-2 sm:inline-block">
              All products →
            </Link>
          </div>
          <ul className="mt-10 grid gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
            {related.map((r) => (
              <li key={r.slug}>
                <ProductCard product={r} />
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}
