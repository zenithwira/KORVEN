"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { Wordmark } from "@/components/ui/Wordmark";
import { NAV } from "@/lib/site";
import { cn } from "@/lib/cn";

export function Header() {
  const pathname = usePathname();
  const [openFor, setOpenFor] = useState<string | null>(null);
  const [scrolled, setScrolled] = useState(false);
  const open = openFor === pathname; // menu closes automatically on navigation
  const closeRef = useRef<HTMLButtonElement>(null);
  const toggleRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpenFor(null);
        toggleRef.current?.focus();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const isActive = (href: string) => (href === "/" ? pathname === "/" : pathname.startsWith(href));

  return (
    <>
      <header
        className={cn(
          "fixed inset-x-0 top-0 z-40 transition-[background-color,backdrop-filter,border-color] duration-500",
          scrolled ? "border-b border-bone/10 bg-carbon/85 backdrop-blur-md" : "border-b border-transparent bg-gradient-to-b from-carbon/70 to-transparent",
        )}
      >
        <div className="mx-auto flex h-[72px] max-w-[1600px] items-center justify-between gap-6 px-5 sm:px-8 lg:px-12">
          <Link href="/" aria-label="KORVEN — home" className="shrink-0 text-bone">
            <Wordmark className="w-[104px] sm:w-[118px]" />
          </Link>

          <nav aria-label="Primary" className="hidden lg:block">
            <ul className="flex items-center gap-8 xl:gap-10">
              {NAV.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    aria-current={isActive(item.href) ? "page" : undefined}
                    className={cn(
                      "ulink py-2 text-[0.75rem] font-medium uppercase tracking-[0.16em] transition-colors",
                      isActive(item.href) ? "text-bone [background-size:100%_1px]" : "text-bone/65 hover:text-bone",
                    )}
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="flex items-center gap-3">
            <Link href="/contact" className="btn btn-bone btn-sm hidden sm:inline-flex">
              <span>Start a project</span>
            </Link>
            <button
              ref={toggleRef}
              type="button"
              className="relative -mr-2 flex h-12 w-12 items-center justify-center lg:hidden"
              aria-expanded={open}
              aria-controls="mobile-menu"
              aria-label="Open menu"
              onClick={() => setOpenFor(pathname)}
            >
              <span className="block h-px w-6 bg-bone shadow-[0_-6px_0_0_var(--color-bone),0_6px_0_0_var(--color-bone)]" />
            </button>
          </div>
        </div>
      </header>

      {/* Full-screen mobile menu */}
      <div
        id="mobile-menu"
        role="dialog"
        aria-modal="true"
        aria-label="Site menu"
        inert={!open}
        className={cn(
          "fixed inset-0 z-50 flex flex-col bg-carbon transition-[clip-path,visibility] duration-700 [transition-timing-function:var(--ease-out-expo)] lg:hidden",
          open ? "visible [clip-path:inset(0_0_0_0)]" : "invisible [clip-path:inset(0_0_100%_0)]",
        )}
      >
        <div className="flex h-[72px] shrink-0 items-center justify-between px-5 sm:px-8">
          <Link href="/" aria-label="KORVEN — home" className="text-bone">
            <Wordmark className="w-[104px]" />
          </Link>
          <button
            ref={closeRef}
            type="button"
            onClick={() => {
              setOpenFor(null);
              toggleRef.current?.focus();
            }}
            className="relative -mr-2 h-12 w-12"
            aria-label="Close menu"
          >
            <span className="absolute left-1/2 top-1/2 block h-px w-6 -translate-x-1/2 rotate-45 bg-bone" />
            <span className="absolute left-1/2 top-1/2 block h-px w-6 -translate-x-1/2 -rotate-45 bg-bone" />
          </button>
        </div>

        <nav aria-label="Mobile" className="flex-1 overflow-y-auto px-5 pb-6 pt-4 sm:px-8">
          <ul className="border-t border-bone/15">
            {NAV.map((item, i) => (
              <li key={item.href} className="overflow-hidden border-b border-bone/15">
                <Link
                  href={item.href}
                  onClick={() => item.href === pathname && setOpenFor(null)}
                  aria-current={isActive(item.href) ? "page" : undefined}
                  className={cn(
                    "display flex items-center justify-between py-4 text-[clamp(1.5rem,7vw,3rem)] transition-[transform,opacity,color] duration-700 [transition-timing-function:var(--ease-out-expo)]",
                    open ? "translate-y-0 opacity-100" : "translate-y-full opacity-0",
                    isActive(item.href) ? "text-earth" : "text-bone",
                  )}
                  style={{ transitionDelay: open ? `${0.12 + i * 0.05}s` : "0s" }}
                >
                  {item.label}
                  <span aria-hidden="true" className="text-base opacity-50">
                    →
                  </span>
                </Link>
              </li>
            ))}
          </ul>
          <div
            className={cn(
              "mt-6 flex flex-col gap-3 transition-opacity duration-700",
              open ? "opacity-100 delay-500" : "opacity-0",
            )}
          >
            <Link href="/configurator" className="btn btn-line-bone w-full">
              <span>Garment configurator</span>
              <span className="arrow" aria-hidden="true">→</span>
            </Link>
          </div>
        </nav>

        <div className="shrink-0 border-t border-bone/15 p-5 sm:px-8">
          <Link href="/contact" className="btn btn-bone w-full">
            <span>Start a project</span>
            <span className="arrow" aria-hidden="true">→</span>
          </Link>
        </div>
      </div>
    </>
  );
}
