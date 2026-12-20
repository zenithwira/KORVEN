"use client";

import Image from "next/image";
import { useState } from "react";
import { cn } from "@/lib/cn";

export interface Capability {
  name: string;
  text: string;
  tags: string[];
  image: string;
  alt: string;
  position?: string;
}

export function CapabilityExplorer({ items }: { items: Capability[] }) {
  const [active, setActive] = useState(0);

  return (
    <div className="grid gap-10 lg:grid-cols-12 lg:gap-16">
      {/* desktop image stack */}
      <div className="relative hidden lg:col-span-5 lg:block">
        <div className="sticky top-28">
          <div className="crop relative aspect-[4/5] overflow-hidden bg-carbon-3 text-bone/70">
            {items.map((it, i) => (
              <Image
                key={it.image}
                src={it.image}
                alt={it.alt}
                fill
                sizes="(min-width: 1024px) 40vw, 100vw"
                className={cn("photo object-cover transition-[opacity,transform] duration-[900ms] ease-out", i === active ? "scale-100 opacity-100" : "scale-105 opacity-0")}
                style={{ objectPosition: it.position ?? "center" }}
                aria-hidden={i !== active}
              />
            ))}
          </div>
          <p className="label mt-3 text-stone">{items[active].name}</p>
        </div>
      </div>

      <ul className="border-t border-carbon/25 lg:col-span-7">
        {items.map((it, i) => {
          const on = i === active;
          return (
            <li key={it.name} className="border-b border-carbon/25">
              <button
                type="button"
                aria-expanded={on}
                onClick={() => setActive(i)}
                onMouseEnter={() => setActive(i)}
                onFocus={() => setActive(i)}
                className="group flex w-full items-start justify-between gap-6 py-6 text-left lg:py-8"
              >
                <span className="min-w-0">
                  <span className={cn("display display-md block transition-colors duration-500", on ? "text-carbon" : "text-carbon/45 group-hover:text-carbon/80")}>{it.name}</span>
                  <span className={cn("grid transition-[grid-template-rows,opacity] duration-700 ease-out", on ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0")}>
                    <span className="overflow-hidden">
                      <span className="block pt-4 lg:hidden">
                        <span className="relative block aspect-[4/3] overflow-hidden bg-carbon-3">
                          <Image src={it.image} alt={it.alt} fill sizes="100vw" className="photo object-cover" style={{ objectPosition: it.position ?? "center" }} />
                        </span>
                      </span>
                      <span className="mt-4 block max-w-lg text-stone">{it.text}</span>
                      <span className="mt-4 flex flex-wrap gap-2">
                        {it.tags.map((t) => (
                          <span key={t} className="label border border-carbon/30 px-2.5 py-1 text-carbon">
                            {t}
                          </span>
                        ))}
                      </span>
                    </span>
                  </span>
                </span>
                <span aria-hidden="true" className={cn("mt-2 text-2xl transition-transform duration-500", on && "rotate-45")}>
                  +
                </span>
              </button>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
