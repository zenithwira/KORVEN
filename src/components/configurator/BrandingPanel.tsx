"use client";

import { useRef, useState, type DragEvent } from "react";
import { cn } from "@/lib/cn";
import {
  ARTWORK_ACCEPT,
  MAX_ARTWORK_FILES,
  MAX_FILE_BYTES,
  formatBytes,
} from "@/lib/upload";
import {
  GARMENTS,
  METHODS,
  getPlacement,
  methodsFor,
  type Artwork,
  type BrandElement,
  type ConfigState,
  type MethodId,
  type PlacementGroup,
} from "./data";

export interface StagedArtwork {
  id: string;
  file: File;
  dataUrl: string;
  w: number;
  h: number;
  targetElementId?: string;
}

export interface BrandingApi {
  artworks: Artwork[];
  staged: StagedArtwork[];
  errors: string[];
  clearErrors: () => void;
  addElement: (placementId: string, method: MethodId) => void;
  updateElement: (id: string, patch: Partial<BrandElement>) => void;
  removeElement: (id: string) => void;
  selectElement: (id: string | null) => void;
  onFiles: (files: FileList | File[], targetElementId?: string) => void;
  commitStaged: (id: string) => void;
  discardStaged: (id: string) => void;
  replaceArtwork: (id: string, file: File) => void;
  removeArtwork: (id: string) => void;
}

const GROUPS: PlacementGroup[] = ["Front", "Back", "Sleeves", "Labels"];

function Thumb({ src, alt }: { src: string; alt: string }) {
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={src}
      alt={alt}
      className="h-14 w-14 shrink-0 object-contain"
      style={{
        backgroundColor: "#d9d4c7",
        backgroundImage:
          "linear-gradient(45deg,#c9c4b6 25%,transparent 25%,transparent 75%,#c9c4b6 75%),linear-gradient(45deg,#c9c4b6 25%,transparent 25%,transparent 75%,#c9c4b6 75%)",
        backgroundSize: "10px 10px",
        backgroundPosition: "0 0,5px 5px",
      }}
    />
  );
}

export function BrandingPanel({ state, api }: { state: ConfigState; api: BrandingApi }) {
  const g = GARMENTS[state.garment];
  const used = new Set(state.elements.map((e) => e.placementId));
  const firstFree = g.placements.find((p) => !used.has(p.id))?.id ?? g.placements[0].id;
  const [placementPick, setPlacementPick] = useState<string>("");
  const [methodPick, setMethodPick] = useState<MethodId | "">("");
  const [over, setOver] = useState(false);
  const dropRef = useRef<HTMLInputElement>(null);
  const targetRef = useRef<string | undefined>(undefined);
  const targetInput = useRef<HTMLInputElement>(null);
  const replaceInput = useRef<HTMLInputElement>(null);
  const replaceId = useRef<string | null>(null);

  const placement = getPlacement(state.garment, placementPick) ? placementPick : firstFree;
  const pObj = getPlacement(state.garment, placement)!;
  const allowed = methodsFor(pObj.group);
  const method: MethodId = allowed.some((m) => m.id === methodPick) ? (methodPick as MethodId) : allowed[0].id;
  const inUse = used.has(placement);

  const onDrop = (e: DragEvent) => {
    e.preventDefault();
    setOver(false);
    if (e.dataTransfer.files?.length) api.onFiles(e.dataTransfer.files);
  };

  return (
    <div className="space-y-10">
      {/* add element */}
      <section aria-labelledby="add-brand">
        <h3 id="add-brand" className="display display-sm">
          Add branding
        </h3>
        <p className="mt-2 text-sm text-ash">Combine as many elements as the garment needs — each one is managed independently.</p>

        <div className="mt-5">
          <label htmlFor="placement" className="label text-ash">
            Placement
          </label>
          <select
            id="placement"
            className="field mt-1 text-bone"
            value={placement}
            onChange={(e) => setPlacementPick(e.target.value)}
          >
            {GROUPS.filter((grp) => g.placements.some((p) => p.group === grp)).map((grp) => (
              <optgroup key={grp} label={grp}>
                {g.placements
                  .filter((p) => p.group === grp)
                  .map((p) => (
                    <option key={p.id} value={p.id}>
                      {p.label}
                      {used.has(p.id) ? " (in use)" : ""} — {p.view} view
                    </option>
                  ))}
              </optgroup>
            ))}
          </select>
        </div>

        <fieldset className="mt-5">
          <legend className="label text-ash">Method</legend>
          <div className="mt-2 flex flex-wrap gap-2">
            {allowed.map((m) => (
              <label key={m.id} className="cursor-pointer">
                <input type="radio" name="method" className="peer sr-only" checked={method === m.id} onChange={() => setMethodPick(m.id)} />
                <span className="inline-flex min-h-11 items-center border border-bone/30 px-4 text-sm transition-colors peer-checked:border-bone peer-checked:bg-bone peer-checked:text-carbon peer-focus-visible:outline peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-earth hover:border-bone">
                  {m.name}
                </span>
              </label>
            ))}
          </div>
          <p className="mt-2 text-sm text-ash">{METHODS.find((m) => m.id === method)?.description}</p>
        </fieldset>

        <button
          type="button"
          className="btn btn-bone mt-6 w-full sm:w-auto"
          onClick={() => {
            if (inUse) {
              const ex = state.elements.find((e) => e.placementId === placement);
              if (ex) api.selectElement(ex.id);
              return;
            }
            api.addElement(placement, method);
          }}
        >
          <span>{inUse ? "Edit existing element" : "Add to garment"}</span>
          <span className="arrow" aria-hidden="true">{inUse ? "→" : "+"}</span>
        </button>
      </section>

      {/* element list */}
      <section aria-labelledby="elements-h">
        <h3 id="elements-h" className="display display-sm">
          On this garment <span className="text-ash">({state.elements.length})</span>
        </h3>
        {state.elements.length === 0 ? (
          <p className="mt-3 border border-dashed border-bone/25 p-5 text-sm text-ash">
            Nothing added yet. Choose a placement above — a chest logo, a large back graphic, sleeve branding or a neck label.
          </p>
        ) : (
          <ul className="mt-4 space-y-3">
            {state.elements.map((el) => {
              const p = getPlacement(state.garment, el.placementId);
              if (!p) return null;
              const sel = el.id === state.selectedId;
              const art = api.artworks.find((a) => a.id === el.artworkId);
              const opts = methodsFor(p.group);
              return (
                <li key={el.id} className={cn("border transition-colors", sel ? "border-earth bg-carbon-2" : "border-bone/20")}>
                  <button
                    type="button"
                    aria-expanded={sel}
                    onClick={() => api.selectElement(sel ? null : el.id)}
                    className="flex min-h-14 w-full items-center justify-between gap-4 px-4 py-3 text-left"
                  >
                    <span>
                      <span className="block font-medium">{p.label}</span>
                      <span className="label mt-0.5 block text-ash">
                        {METHODS.find((m) => m.id === el.method)?.name} · {art ? art.name : "no artwork yet"}
                      </span>
                    </span>
                    <span aria-hidden="true" className={cn("text-xl transition-transform", sel && "rotate-45")}>
                      +
                    </span>
                  </button>

                  {sel && (
                    <div className="space-y-5 border-t border-bone/15 p-4">
                      <div>
                        <label htmlFor={`m-${el.id}`} className="label text-ash">
                          Method
                        </label>
                        <select
                          id={`m-${el.id}`}
                          className="field mt-1 text-bone"
                          value={el.method}
                          onChange={(e) => api.updateElement(el.id, { method: e.target.value as MethodId })}
                        >
                          {opts.map((m) => (
                            <option key={m.id} value={m.id}>
                              {m.name}
                            </option>
                          ))}
                        </select>
                      </div>

                      <div>
                        <label htmlFor={`a-${el.id}`} className="label text-ash">
                          Artwork
                        </label>
                        <select
                          id={`a-${el.id}`}
                          className="field mt-1 text-bone"
                          value={el.artworkId ?? ""}
                          onChange={(e) => api.updateElement(el.id, { artworkId: e.target.value || null })}
                        >
                          <option value="">No artwork yet (placeholder)</option>
                          {api.artworks.map((a) => (
                            <option key={a.id} value={a.id}>
                              {a.name}
                            </option>
                          ))}
                        </select>
                        <button
                          type="button"
                          className="ulink label mt-3 inline-flex min-h-11 items-center gap-2 text-bone"
                          onClick={() => {
                            targetRef.current = el.id;
                            targetInput.current?.click();
                          }}
                        >
                          Upload artwork for this placement ↑
                        </button>
                      </div>

                      <div>
                        <div className="flex items-baseline justify-between">
                          <label htmlFor={`s-${el.id}`} className="label text-ash">
                            Size within placement area
                          </label>
                          <span className="label tabular-nums">{Math.round(el.scale * 100)}%</span>
                        </div>
                        <input
                          id={`s-${el.id}`}
                          type="range"
                          className="range mt-1"
                          min={25}
                          max={100}
                          step={1}
                          value={Math.round(el.scale * 100)}
                          onChange={(e) => api.updateElement(el.id, { scale: Number(e.target.value) / 100 })}
                        />
                        <p className="mt-1 text-sm text-ash">
                          Drag the highlighted artwork on the preview to position it, or focus it and use the arrow keys. It stays inside the {p.label.toLowerCase()} area.
                        </p>
                      </div>

                      <div className="flex flex-wrap gap-3">
                        <button type="button" className="btn btn-line-bone btn-sm" onClick={() => api.updateElement(el.id, { ox: 0, oy: 0 })}>
                          Centre in area
                        </button>
                        <button type="button" className="btn btn-line-bone btn-sm" onClick={() => api.removeElement(el.id)}>
                          Remove element
                        </button>
                      </div>
                    </div>
                  )}
                </li>
              );
            })}
          </ul>
        )}
      </section>

      {/* artwork library */}
      <section aria-labelledby="art-h">
        <h3 id="art-h" className="display display-sm">
          Artwork
        </h3>
        <p className="mt-2 text-sm text-ash">
          PNG, JPG or SVG · up to {formatBytes(MAX_FILE_BYTES)} each · {MAX_ARTWORK_FILES} files maximum. Files stay in your browser until you send an enquiry.
        </p>

        <label
          onDragOver={(e) => {
            e.preventDefault();
            setOver(true);
          }}
          onDragLeave={() => setOver(false)}
          onDrop={onDrop}
          className={cn(
            "mt-4 flex min-h-32 cursor-pointer flex-col items-center justify-center gap-2 border border-dashed p-6 text-center transition-colors focus-within:outline focus-within:outline-2 focus-within:outline-earth",
            over ? "border-earth bg-earth/10" : "border-bone/35 hover:border-bone",
          )}
        >
          <span className="display display-sm">Upload artwork</span>
          <span className="text-sm text-ash">Drop files here or tap to browse</span>
          <input
            ref={dropRef}
            type="file"
            multiple
            accept={ARTWORK_ACCEPT}
            className="sr-only"
            onChange={(e) => {
              if (e.target.files?.length) api.onFiles(e.target.files);
              e.target.value = "";
            }}
          />
        </label>
        {/* hidden inputs for targeted upload / replace */}
        <input
          ref={targetInput}
          type="file"
          accept={ARTWORK_ACCEPT}
          className="sr-only"
          tabIndex={-1}
          aria-hidden="true"
          onChange={(e) => {
            if (e.target.files?.length) api.onFiles(e.target.files, targetRef.current);
            e.target.value = "";
          }}
        />
        <input
          ref={replaceInput}
          type="file"
          accept={ARTWORK_ACCEPT}
          className="sr-only"
          tabIndex={-1}
          aria-hidden="true"
          onChange={(e) => {
            const f = e.target.files?.[0];
            if (f && replaceId.current) api.replaceArtwork(replaceId.current, f);
            e.target.value = "";
          }}
        />

        {api.errors.length > 0 && (
          <div role="alert" className="mt-4 border border-[#b4503f] bg-[#b4503f]/10 p-4 text-sm">
            <ul className="space-y-1">
              {api.errors.map((er, i) => (
                <li key={i}>{er}</li>
              ))}
            </ul>
            <button type="button" className="ulink label mt-3 py-1" onClick={api.clearErrors}>
              Dismiss
            </button>
          </div>
        )}

        {api.staged.length > 0 && (
          <ul className="mt-4 space-y-3" aria-label="Artwork awaiting confirmation">
            {api.staged.map((s) => {
              const target = s.targetElementId ? state.elements.find((e) => e.id === s.targetElementId) : undefined;
              const tp = target ? getPlacement(state.garment, target.placementId) : undefined;
              return (
                <li key={s.id} className="flex flex-wrap items-center gap-4 border border-earth/60 bg-carbon-2 p-3">
                  <Thumb src={s.dataUrl} alt={`Preview of ${s.file.name}`} />
                  <div className="min-w-0 flex-1">
                    <p className="truncate font-medium">{s.file.name}</p>
                    <p className="label text-ash">
                      {formatBytes(s.file.size)} · {s.w}×{s.h}
                      {tp ? ` · for ${tp.label}` : ""}
                    </p>
                  </div>
                  <div className="flex gap-2">
                    <button type="button" className="btn btn-bone btn-sm" onClick={() => api.commitStaged(s.id)}>
                      {tp ? "Use artwork" : "Add"}
                    </button>
                    <button type="button" className="btn btn-line-bone btn-sm" onClick={() => api.discardStaged(s.id)}>
                      Discard
                    </button>
                  </div>
                </li>
              );
            })}
          </ul>
        )}

        {api.artworks.length > 0 && (
          <ul className="mt-4 divide-y divide-bone/15 border-y border-bone/15" aria-label="Uploaded artwork">
            {api.artworks.map((a) => {
              const n = state.elements.filter((e) => e.artworkId === a.id).length;
              return (
                <li key={a.id} className="flex flex-wrap items-center gap-4 py-3">
                  <Thumb src={a.dataUrl} alt={a.name} />
                  <div className="min-w-0 flex-1">
                    <p className="truncate font-medium">{a.name}</p>
                    <p className="label text-ash">
                      {formatBytes(a.size)} · {n ? `used ${n}×` : "not placed yet"}
                    </p>
                  </div>
                  <div className="flex gap-2">
                    <button
                      type="button"
                      className="btn btn-line-bone btn-sm"
                      onClick={() => {
                        replaceId.current = a.id;
                        replaceInput.current?.click();
                      }}
                    >
                      Replace
                    </button>
                    <button type="button" className="btn btn-line-bone btn-sm" onClick={() => api.removeArtwork(a.id)} aria-label={`Remove ${a.name}`}>
                      Remove
                    </button>
                  </div>
                </li>
              );
            })}
          </ul>
        )}
      </section>
    </div>
  );
}
