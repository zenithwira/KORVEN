import { cn } from "@/lib/cn";

/**
 * Custom KORVEN wordmark — an extended, squared geometric construction
 * drawn as vector paths (no font dependency) so it stays crisp at any size.
 */
export function Wordmark({ className, title = "KORVEN" }: { className?: string; title?: string }) {
  return (
    <svg
      viewBox="0 0 1538 162"
      role="img"
      aria-label={title}
      className={cn("block h-auto", className)}
      fill="currentColor"
    >
      {/* K */}
      <path d="M0 0H48V162H0Z" />
      <path d="M185 0H258L130 81L258 162H185L50 81Z" />
      {/* O */}
      <path
        fillRule="evenodd"
        d="M315 0H463C500 0 518 20 518 52V110C518 142 500 162 463 162H315C278 162 260 142 260 110V52C260 20 278 0 315 0ZM322 35C312 35 305 40 305 50V112C305 122 312 127 322 127H456C466 127 473 122 473 112V50C473 40 466 35 456 35Z"
      />
      {/* R */}
      <path
        fillRule="evenodd"
        d="M544 0H710C762 0 785 28 785 60C785 88 767 106 740 111L785 162H717L650 112H590V162H544ZM590 37V77H722C735 77 740 70 740 57C740 44 735 37 722 37Z"
      />
      {/* V */}
      <path d="M783 0H840L921 115L1005 0H1060L945 162H900Z" />
      {/* E */}
      <path d="M1075 0H1297V37H1120V63H1280V99H1120V127H1297V162H1075Z" />
      {/* N */}
      <path d="M1323 0H1362L1495 105V0H1538V162H1498L1365 57V162H1323Z" />
    </svg>
  );
}
