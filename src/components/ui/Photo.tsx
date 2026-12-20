import Image from "next/image";
import { cn } from "@/lib/cn";
import { Reveal } from "./Reveal";

export function Photo({
  src,
  alt,
  ratio = "4 / 5",
  sizes = "(min-width: 1024px) 40vw, 100vw",
  priority,
  position = "center",
  className,
  imgClassName,
  reveal = true,
  delay = 0,
  hover = false,
  raw = false,
}: {
  src: string;
  alt: string;
  ratio?: string;
  sizes?: string;
  priority?: boolean;
  position?: string;
  className?: string;
  imgClassName?: string;
  reveal?: boolean;
  delay?: number;
  hover?: boolean;
  /** Skip the monochrome treatment (used for CMS photography already graded). */
  raw?: boolean;
}) {
  const body = (
    <Image
      src={src}
      alt={alt}
      fill
      sizes={sizes}
      priority={priority}
      className={cn("object-cover", !raw && "photo", imgClassName)}
      style={{ objectPosition: position }}
    />
  );
  const positioned = /(^|\s)(absolute|fixed|sticky)(\s|$)/.test(className ?? "");
  const cls = cn(!positioned && "relative", "overflow-hidden bg-carbon-3", hover && "photo-hover", className);
  if (!reveal) {
    return (
      <div className={cls} style={{ aspectRatio: ratio }}>
        {body}
      </div>
    );
  }
  return (
    <Reveal variant="clip" delay={delay} className={cls} style={{ aspectRatio: ratio }}>
      {body}
    </Reveal>
  );
}
