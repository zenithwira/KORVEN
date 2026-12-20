import Link from "next/link";
import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

export type ButtonVariant = "bone" | "carbon" | "line-bone" | "line-carbon" | "earth";

export function LinkButton({
  href,
  children,
  variant = "bone",
  small,
  arrow = true,
  className,
  external,
}: {
  href: string;
  children: ReactNode;
  variant?: ButtonVariant;
  small?: boolean;
  arrow?: boolean;
  className?: string;
  external?: boolean;
}) {
  const cls = cn("btn", `btn-${variant}`, small && "btn-sm", className);
  const inner = (
    <>
      <span>{children}</span>
      {arrow && (
        <span className="arrow" aria-hidden="true">
          →
        </span>
      )}
    </>
  );
  if (external) {
    return (
      <a href={href} className={cls} target="_blank" rel="noopener noreferrer">
        {inner}
      </a>
    );
  }
  return (
    <Link href={href} className={cls}>
      {inner}
    </Link>
  );
}

export function TextLink({
  href,
  children,
  className,
}: {
  href: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <Link href={href} className={cn("ulink label inline-flex items-center gap-3 py-2", className)}>
      {children}
      <span aria-hidden="true">→</span>
    </Link>
  );
}
