"use client";

import { useId, useRef, type KeyboardEvent, type PointerEvent, type Ref } from "react";
import {
  GARMENTS,
  METHODS,
  VIEWBOX,
  colourById,
  type Artwork,
  type BrandElement,
  type GarmentId,
  type Placement,
  type ViewId,
} from "./data";

/* ───────── colour helpers ───────── */
function hexToRgb(hex: string): [number, number, number] {
  const h = hex.replace("#", "");
  return [parseInt(h.slice(0, 2), 16), parseInt(h.slice(2, 4), 16), parseInt(h.slice(4, 6), 16)];
}
export function mix(hex: string, to: string, t: number) {
  const a = hexToRgb(hex);
  const b = hexToRgb(to);
  const c = a.map((v, i) => Math.round(v + (b[i] - v) * t));
  return `rgb(${c[0]} ${c[1]} ${c[2]})`;
}
export function luminance(hex: string) {
  const [r, g, b] = hexToRgb(hex).map((v) => v / 255);
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

/* ───────── silhouettes ───────── */
const TEE_FRONT =
  "M155 58 L95 80 L32 170 L78 206 L108 178 L108 436 Q200 446 292 436 L292 178 L322 206 L368 170 L305 80 L245 58 C225 84 175 84 155 58 Z";
const TEE_BACK =
  "M155 58 L95 80 L32 170 L78 206 L108 178 L108 436 Q200 446 292 436 L292 178 L322 206 L368 170 L305 80 L245 58 C225 68 175 68 155 58 Z";

const sweatBody = (neckDrop: number) =>
  `M155 60 L98 84 C72 112 52 250 44 372 L41 402 L95 410 L96 382 L108 236 L108 448 L292 448 L292 236 L304 382 L305 410 L359 402 L356 372 C348 250 328 112 302 84 L245 60 C225 ${60 + neckDrop} 175 ${60 + neckDrop} 155 60 Z`;
const SWEAT_FRONT = sweatBody(22);
const SWEAT_BACK = sweatBody(9);

const HOOD_FRONT = "M146 74 C122 10 278 10 254 74 C244 98 156 98 146 74 Z";
const HOOD_BACK = "M146 72 C126 14 274 14 254 72 C264 104 238 128 200 130 C162 128 136 104 146 72 Z";

const JOG =
  "M124 44 H276 L316 404 L304 438 H216 L200 224 L184 438 H96 L84 404 Z";

function sil(garment: GarmentId, view: ViewId): string[] {
  switch (garment) {
    case "tshirt":
      return [view === "front" ? TEE_FRONT : TEE_BACK];
    case "sweatshirt":
      return [view === "front" ? SWEAT_FRONT : SWEAT_BACK];
    case "hoodie":
      return view === "front" ? [SWEAT_FRONT, HOOD_FRONT] : [SWEAT_BACK, HOOD_BACK];
    case "joggers":
      return [JOG];
  }
}

/* ───────── garment art ───────── */
function GarmentArt({ garment, view, hex, uid }: { garment: GarmentId; view: ViewId; hex: string; uid: string }) {
  const light = luminance(hex) > 0.45;
  const seam = light ? "rgba(23,23,23,.34)" : "rgba(233,229,220,.2)";
  const rib = mix(hex, light ? "#000000" : "#ffffff", light ? 0.09 : 0.07);
  const ribLine = light ? "rgba(0,0,0,.16)" : "rgba(255,255,255,.1)";
  const edge = light ? "rgba(23,23,23,.4)" : "rgba(233,229,220,.2)";
  const cord = light ? "#2b2b28" : "#d9d4c7";
  const parts = sil(garment, view);
  const clip = `${uid}-clip`;
  const front = view === "front";

  const stitch = { fill: "none", stroke: seam, strokeWidth: 1.2, strokeDasharray: "3.5 3" } as const;
  const line = { fill: "none", stroke: seam, strokeWidth: 1.3 } as const;

  return (
    <g>
      <defs>
        <clipPath id={clip}>
          {parts.map((d, i) => (
            <path key={i} d={d} />
          ))}
        </clipPath>
        <linearGradient id={`${uid}-h`} x1="0" x2="1" y1="0" y2="0">
          <stop offset="0" stopColor="#000" stopOpacity=".34" />
          <stop offset=".16" stopColor="#000" stopOpacity=".08" />
          <stop offset=".42" stopColor="#fff" stopOpacity=".07" />
          <stop offset=".6" stopColor="#fff" stopOpacity=".02" />
          <stop offset=".84" stopColor="#000" stopOpacity=".1" />
          <stop offset="1" stopColor="#000" stopOpacity=".38" />
        </linearGradient>
        <linearGradient id={`${uid}-v`} x1="0" x2="0" y1="0" y2="1">
          <stop offset="0" stopColor="#fff" stopOpacity=".08" />
          <stop offset=".55" stopColor="#fff" stopOpacity="0" />
          <stop offset="1" stopColor="#000" stopOpacity=".2" />
        </linearGradient>
      </defs>

      {/* base colour layer */}
      {parts.map((d, i) => (
        <path key={i} d={d} fill={hex} />
      ))}

      {/* construction detail layer (under shading) */}
      <g clipPath={`url(#${clip})`}>
        {garment === "tshirt" && (
          <>
            <path d={front ? "M155 58 C175 84 225 84 245 58" : "M155 58 C175 68 225 68 245 58"} fill="none" stroke={rib} strokeWidth={front ? 11 : 9} />
            <path d="M96 82 L108 178 M304 82 L292 178" {...line} />
            <path d="M37.6 162.9 L83.6 198.9 M362.4 162.9 L316.4 198.9" {...stitch} />
            <path d="M108 426 Q200 436 292 426" {...stitch} />
            {!front && <path d="M108 108 Q200 124 292 108" {...stitch} />}
          </>
        )}

        {(garment === "hoodie" || garment === "sweatshirt") && (
          <>
            {/* ribbed cuffs + hem */}
            <path d="M43 380 L96 388 L95 410 L41 402 Z M357 380 L304 388 L305 410 L359 402 Z" fill={rib} />
            <path d="M108 424 H292 V448 H108 Z" fill={rib} />
            <path
              d={[...Array(9)].map((_, i) => `M${122 + i * 20.5} 424 V448`).join(" ") + " M47 384 L45 406 M58 386 L56 408 M70 388 L68 409 M82 389 L81 410 M353 384 L355 406 M342 386 L344 408 M330 388 L332 409 M318 389 L319 410"}
              stroke={ribLine}
              strokeWidth="1"
              fill="none"
            />
            <path d="M43 380 L96 388 M108 424 H292 M357 380 L304 388" {...line} />
            <path d="M98 86 C80 130 64 250 58 372 M302 86 C320 130 336 250 342 372" {...stitch} />
            {garment === "sweatshirt" && (
              <>
                <path d={front ? "M155 60 C175 82 225 82 245 60" : "M155 60 C175 70 225 70 245 60"} fill="none" stroke={rib} strokeWidth={front ? 14 : 12} />
                {front && <path d="M186 82 L200 100 L214 82" {...line} />}
              </>
            )}
            {garment === "hoodie" && front && (
              <>
                <path d="M128 316 L272 316 L292 424 L108 424 Z" {...line} />
                <path d="M126 318 L148 354 M274 318 L252 354" {...line} strokeWidth="1.6" />
              </>
            )}
          </>
        )}

        {garment === "joggers" && (
          <>
            <path d="M124 44 H276 L279 74 H121 Z" fill={rib} />
            <path d="M84 404 L186 404 L184 438 L96 438 Z M316 404 L214 404 L216 438 L304 438 Z" fill={rib} />
            <path
              d={[...Array(7)].map((_, i) => `M${104 + i * 13} 404 V438`).join(" ") + " " + [...Array(7)].map((_, i) => `M${224 + i * 13} 404 V438`).join(" ")}
              stroke={ribLine}
              strokeWidth="1"
              fill="none"
            />
            <path d="M124 74 H276 M84 404 L186 404 M316 404 L214 404" {...line} />
            {front ? (
              <>
                <path d="M200 74 V224" {...line} />
                <path d="M121 92 Q146 108 150 164 M279 92 Q254 108 250 164" {...stitch} />
              </>
            ) : (
              <>
                <path d="M200 74 V224" {...line} />
                <path d="M122 124 Q200 138 278 124" {...stitch} />
                <path d="M222 98 H266 V146 H222 Z" {...stitch} />
              </>
            )}
          </>
        )}

        {/* hood details */}
        {garment === "hoodie" && front && (
          <>
            <path d="M166 74 C158 36 242 36 234 74 C226 90 174 90 166 74 Z" fill={mix(hex, "#000000", 0.55)} />
            <path d="M146 74 C122 10 278 10 254 74" fill="none" stroke={edge} strokeWidth="1" />
            <path d="M166 74 C158 36 242 36 234 74 C226 90 174 90 166 74 Z" fill="none" stroke={seam} strokeWidth="1.4" />
          </>
        )}
        {garment === "hoodie" && !front && <path d="M200 20 V128" {...line} />}
      </g>

      {/* soft cylindrical shading + vertical falloff */}
      <g clipPath={`url(#${clip})`} pointerEvents="none">
        <rect x="0" y="0" width={VIEWBOX.w} height={VIEWBOX.h} fill={`url(#${uid}-h)`} />
        <rect x="0" y="0" width={VIEWBOX.w} height={VIEWBOX.h} fill={`url(#${uid}-v)`} />
        {/* gentle fold lines */}
        <path d="M150 200 C158 262 146 340 156 440" stroke="#fff" strokeOpacity=".06" strokeWidth="14" fill="none" strokeLinecap="round" />
        <path d="M250 230 C244 300 254 370 246 440" stroke="#000" strokeOpacity=".07" strokeWidth="12" fill="none" strokeLinecap="round" />
      </g>

      {/* silhouette edge */}
      {parts.map((d, i) => (
        <path key={i} d={d} fill="none" stroke={edge} strokeWidth="1.2" strokeLinejoin="round" />
      ))}

      {/* hoodie drawstrings sit above shading */}
      {garment === "hoodie" && front && (
        <g stroke={cord} strokeWidth="3" strokeLinecap="round" fill="none">
          <path d="M186 90 C184 120 186 140 184 164" />
          <path d="M214 90 C216 120 214 140 216 164" />
          <path d="M184 164 V172 M216 164 V172" strokeWidth="5" />
        </g>
      )}
      {garment === "joggers" && front && (
        <g stroke={cord} strokeWidth="3" strokeLinecap="round" fill="none">
          <path d="M192 66 C188 90 186 108 184 130" />
          <path d="M208 66 C212 90 214 108 216 130" />
          <path d="M184 130 V138 M216 130 V138" strokeWidth="5" />
          <circle cx="200" cy="62" r="5" fill={cord} stroke="none" />
        </g>
      )}
    </g>
  );
}

/* ───────── branding layer ───────── */
export function elementBox(el: BrandElement, placement: Placement, art?: Artwork) {
  const R = placement.rect;
  const aspect = art ? Math.max(0.05, art.w / Math.max(1, art.h)) : R.w / R.h;
  const fit = Math.min(R.w / aspect, R.h);
  const h0 = fit;
  const w0 = fit * aspect;
  const w = w0 * el.scale;
  const h = h0 * el.scale;
  const tx = (R.w - w) / 2;
  const ty = (R.h - h) / 2;
  return { x: R.x + tx + el.ox * tx, y: R.y + ty + el.oy * ty, w, h, tx, ty };
}

interface Props {
  garment: GarmentId;
  colour: string;
  view: ViewId;
  elements?: BrandElement[];
  artworks?: Artwork[];
  selectedId?: string | null;
  /** Show outlines of every supported placement area for this view. */
  guides?: boolean;
  interactive?: boolean;
  onSelect?: (id: string | null) => void;
  onMove?: (id: string, ox: number, oy: number) => void;
  className?: string;
  title?: string;
  /** Optional external ref to the <svg> (used to rasterise previews for enquiries). */
  svgRef?: Ref<SVGSVGElement>;
}

export function GarmentPreview({
  garment,
  colour,
  view,
  elements = [],
  artworks = [],
  selectedId = null,
  guides = false,
  interactive = false,
  onSelect,
  onMove,
  className,
  title,
  svgRef: externalRef,
}: Props) {
  const uid = useId().replace(/:/g, "");
  const svgRef = useRef<SVGSVGElement | null>(null);
  const drag = useRef<{ id: string; sx: number; sy: number; ox: number; oy: number; tx: number; ty: number } | null>(null);
  const hex = colourById(colour).hex;
  const light = luminance(hex) > 0.45;
  const ink = light ? "#171717" : "#e9e5dc";
  const placements = GARMENTS[garment].placements.filter((p) => p.view === view);
  const visible = elements.filter((e) => placements.some((p) => p.id === e.placementId));
  const selected = visible.find((e) => e.id === selectedId);

  const toSvg = (e: PointerEvent) => {
    const svg = svgRef.current;
    if (!svg) return null;
    const m = svg.getScreenCTM();
    if (!m) return null;
    const pt = new DOMPoint(e.clientX, e.clientY).matrixTransform(m.inverse());
    return { x: pt.x, y: pt.y };
  };

  const onDown = (e: PointerEvent<SVGGElement>, el: BrandElement, tx: number, ty: number) => {
    if (!interactive) return;
    if (el.id !== selectedId) {
      onSelect?.(el.id);
      return;
    }
    const p = toSvg(e);
    if (!p) return;
    (e.currentTarget as Element).setPointerCapture(e.pointerId);
    drag.current = { id: el.id, sx: p.x, sy: p.y, ox: el.ox, oy: el.oy, tx, ty };
  };
  const onMoveEv = (e: PointerEvent<SVGGElement>) => {
    const d = drag.current;
    if (!d) return;
    const p = toSvg(e);
    if (!p) return;
    const ox = d.tx > 0.5 ? Math.max(-1, Math.min(1, d.ox + (p.x - d.sx) / d.tx)) : 0;
    const oy = d.ty > 0.5 ? Math.max(-1, Math.min(1, d.oy + (p.y - d.sy) / d.ty)) : 0;
    onMove?.(d.id, ox, oy);
  };
  const onUp = () => {
    drag.current = null;
  };
  const onKey = (e: KeyboardEvent<SVGGElement>, el: BrandElement) => {
    const step = e.shiftKey ? 0.25 : 0.08;
    const k = e.key;
    if (k === "Enter" || k === " ") {
      e.preventDefault();
      onSelect?.(el.id);
      return;
    }
    if (!["ArrowLeft", "ArrowRight", "ArrowUp", "ArrowDown"].includes(k)) return;
    e.preventDefault();
    const ox = Math.max(-1, Math.min(1, el.ox + (k === "ArrowRight" ? step : k === "ArrowLeft" ? -step : 0)));
    const oy = Math.max(-1, Math.min(1, el.oy + (k === "ArrowDown" ? step : k === "ArrowUp" ? -step : 0)));
    onMove?.(el.id, ox, oy);
  };

  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      ref={(node) => {
        svgRef.current = node;
        if (typeof externalRef === "function") externalRef(node);
        else if (externalRef) (externalRef as { current: SVGSVGElement | null }).current = node;
      }}
      viewBox={`0 0 ${VIEWBOX.w} ${VIEWBOX.h}`}
      className={className}
      role="img"
      aria-label={title ?? `${GARMENTS[garment].name}, ${colourById(colour).name}, ${view} view`}
      onPointerDown={(e) => {
        if (interactive && e.target === e.currentTarget) onSelect?.(null);
      }}
      style={{ touchAction: "pan-y" }}
    >
      <GarmentArt garment={garment} view={view} hex={hex} uid={uid} />

      {guides && (
        <g pointerEvents="none">
          {placements.map((p) => {
            const active = selected?.placementId === p.id;
            return (
              <rect
                key={p.id}
                x={p.rect.x}
                y={p.rect.y}
                width={p.rect.w}
                height={p.rect.h}
                fill={active ? "rgba(166,139,106,.14)" : "none"}
                stroke={active ? "#a68b6a" : ink}
                strokeOpacity={active ? 1 : 0.35}
                strokeWidth={active ? 1.4 : 1}
                strokeDasharray={active ? undefined : "3 3"}
              />
            );
          })}
        </g>
      )}

      {visible.map((el) => {
        const p = placements.find((x) => x.id === el.placementId)!;
        const art = artworks.find((a) => a.id === el.artworkId);
        const b = elementBox(el, p, art);
        const sel = interactive && el.id === selectedId;
        const method = METHODS.find((m) => m.id === el.method);
        const fs = Math.max(4.5, Math.min(11, b.h * 0.3, b.w * 0.2));
        return (
          <g
            key={el.id}
            onPointerDown={(e) => onDown(e, el, b.tx, b.ty)}
            onPointerMove={onMoveEv}
            onPointerUp={onUp}
            onPointerCancel={onUp}
            onKeyDown={(e) => interactive && onKey(e, el)}
            tabIndex={interactive ? 0 : undefined}
            role={interactive ? "button" : undefined}
            aria-label={interactive ? `${p.label} branding element. Arrow keys nudge position.` : undefined}
            style={{
              cursor: interactive ? (sel ? "grab" : "pointer") : undefined,
              touchAction: sel ? "none" : "pan-y",
              outline: "none",
            }}
          >
            {art ? (
              <image href={art.dataUrl} x={b.x} y={b.y} width={b.w} height={b.h} preserveAspectRatio="xMidYMid meet" />
            ) : (
              <>
                <rect x={b.x} y={b.y} width={b.w} height={b.h} fill={ink} fillOpacity=".1" stroke={ink} strokeOpacity=".75" strokeDasharray="3 2" strokeWidth="1" />
                <text
                  x={b.x + b.w / 2}
                  y={b.y + b.h / 2}
                  textAnchor="middle"
                  dominantBaseline="central"
                  fontFamily="ui-monospace, monospace"
                  fontSize={fs}
                  fill={ink}
                  fillOpacity=".85"
                  letterSpacing=".5"
                >
                  {method?.short}
                </text>
              </>
            )}
            {sel && (
              <>
                <rect x={b.x - 2} y={b.y - 2} width={b.w + 4} height={b.h + 4} fill="rgba(166,139,106,.08)" stroke="#a68b6a" strokeWidth="1.2" />
                <rect x={b.x + b.w - 1} y={b.y + b.h - 1} width="6" height="6" fill="#a68b6a" />
              </>
            )}
            {/* generous invisible hit area for touch */}
            <rect x={b.x - 4} y={b.y - 4} width={b.w + 8} height={b.h + 8} fill="transparent" />
          </g>
        );
      })}
    </svg>
  );
}
