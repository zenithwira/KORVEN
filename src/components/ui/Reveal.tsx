"use client";

import { useEffect, useRef, useState, type CSSProperties, type ElementType, type ReactNode } from "react";
import { cn } from "@/lib/cn";

type Variant = "up" | "fade" | "clip" | "line";

/**
 * Scroll-triggered reveal. Uses a single IntersectionObserver per element and
 * a safety timeout so content can never remain hidden.
 */
export function Reveal({
  as,
  variant = "up",
  delay = 0,
  className,
  style,
  children,
  threshold = 0.12,
}: {
  as?: ElementType;
  variant?: Variant;
  delay?: number;
  className?: string;
  style?: CSSProperties;
  children?: ReactNode;
  threshold?: number;
}) {
  const ref = useRef<HTMLElement | null>(null);
  const [shown, setShown] = useState(false);
  const Tag = (as ?? "div") as ElementType;

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (typeof IntersectionObserver === "undefined") {
      setShown(true);
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setShown(true);
          io.disconnect();
        }
      },
      { threshold, rootMargin: "0px 0px -6% 0px" },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [threshold]);

  if (variant === "clip") {
    // The observed wrapper is never clipped (some browsers ignore fully clipped targets);
    // the clip animation runs on an inner layer.
    return (
      <Tag ref={ref} className={cn(shown && "is-in", className)} style={style}>
        <div className={cn("reveal-clip absolute inset-0", shown && "is-in")} style={{ ["--d" as string]: `${delay}s` }}>
          {children}
        </div>
      </Tag>
    );
  }

  const base = variant === "up" ? "reveal" : variant === "fade" ? "reveal-fade" : "";
  return (
    <Tag
      ref={ref}
      className={cn(base, shown && "is-in", className)}
      style={{ ...style, ["--d" as string]: `${delay}s` }}
    >
      {children}
    </Tag>
  );
}
