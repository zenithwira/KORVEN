"use client";

import { useCallback, useMemo, useRef, useState } from "react";
import { cn } from "@/lib/cn";
import { MAX_ARTWORK_FILES, MAX_TOTAL_BYTES, checkFile, formatBytes } from "@/lib/upload";
import { GarmentPreview } from "./GarmentPreview";
import { BrandingPanel, type BrandingApi, type StagedArtwork } from "./BrandingPanel";
import { ReviewPanel, type StepId } from "./ReviewPanel";
import { svgToJpeg } from "./preview-export";
import { compressSizes } from "./summary";
import {
  COLOURS,
  DEFAULT_STATE,
  FABRICS,
  GARMENTS,
  GARMENT_ORDER,
  SIZES,
  getPlacement,
  type Artwork,
  type BrandElement,
  type ConfigState,
  type FabricId,
  type GarmentId,
  type MethodId,
  type SizeId,
  type ViewId,
} from "./data";

const STEPS: { id: StepId; label: string }[] = [
  { id: "garment", label: "Garment" },
  { id: "material", label: "Material" },
  { id: "branding", label: "Branding" },
  { id: "production", label: "Production" },
  { id: "review", label: "Review" },
];

const PREVIEW_RESERVE = 700 * 1024;
let counter = 0;
const uid = (p: string) => `${p}-${Date.now().toString(36)}${(counter++).toString(36)}`;

const defaultFabric = (g: GarmentId): FabricId => (g === "tshirt" ? "cotton" : "french-terry");

function readDataUrl(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const r = new FileReader();
    r.onload = () => resolve(String(r.result));
    r.onerror = () => reject(new Error("read"));
    r.readAsDataURL(file);
  });
}

async function readArtwork(file: File): Promise<{ dataUrl: string; w: number; h: number }> {
  const dataUrl = await readDataUrl(file);
  let vb: { w: number; h: number } | null = null;
  if (file.type === "image/svg+xml" || file.name.toLowerCase().endsWith(".svg")) {
    const m = (await file.text()).match(/viewBox\s*=\s*["']\s*[-\d.]+[\s,]+[-\d.]+[\s,]+([\d.]+)[\s,]+([\d.]+)/i);
    if (m) vb = { w: parseFloat(m[1]), h: parseFloat(m[2]) };
  }
  const dims = await new Promise<{ w: number; h: number }>((resolve, reject) => {
    const img = new Image();
    img.onload = () => resolve({ w: img.naturalWidth, h: img.naturalHeight });
    img.onerror = () => reject(new Error("decode"));
    img.src = dataUrl;
  });
  const w = vb?.w || dims.w || 100;
  const h = vb?.h || dims.h || 100;
  return { dataUrl, w: Math.round(w), h: Math.round(h) };
}

export function Configurator({ initialGarment, initialColour }: { initialGarment?: GarmentId; initialColour?: string }) {
  const [state, setState] = useState<ConfigState>(() => {
    const garment = initialGarment ?? DEFAULT_STATE.garment;
    return {
      ...DEFAULT_STATE,
      garment,
      fabric: defaultFabric(garment),
      colour: COLOURS.some((c) => c.id === initialColour) ? (initialColour as string) : DEFAULT_STATE.colour,
    };
  });
  const [artworks, setArtworks] = useState<Artwork[]>([]);
  const [staged, setStaged] = useState<StagedArtwork[]>([]);
  const [errors, setErrors] = useState<string[]>([]);
  const [step, setStep] = useState<StepId>("garment");
  const [guides, setGuides] = useState(true);
  const [notice, setNotice] = useState<string | null>(null);
  const [resetArmed, setResetArmed] = useState(false);
  const resetTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const frontRef = useRef<SVGSVGElement | null>(null);
  const backRef = useRef<SVGSVGElement | null>(null);
  const panelTop = useRef<HTMLDivElement>(null);

  const g = GARMENTS[state.garment];
  const colour = COLOURS.find((c) => c.id === state.colour)!;
  const fabric = FABRICS.find((f) => f.id === state.fabric)!;

  const patch = (p: Partial<ConfigState>) => setState((s) => ({ ...s, ...p }));

  const goStep = (s: StepId) => {
    setStep(s);
    requestAnimationFrame(() => {
      const el = panelTop.current;
      if (el && el.getBoundingClientRect().top < 0) el.scrollIntoView({ behavior: "smooth", block: "start" });
    });
  };

  const setGarment = (id: GarmentId) => {
    if (id === state.garment) return;
    const keep = state.elements.filter((e) => getPlacement(id, e.placementId));
    const dropped = state.elements.length - keep.length;
    setNotice(
      dropped
        ? `${dropped} branding element${dropped > 1 ? "s were" : " was"} removed — ${GARMENTS[id].name} doesn't have ${dropped > 1 ? "those placements" : "that placement"}.`
        : null,
    );
    setState((s) => ({
      ...s,
      garment: id,
      view: "front",
      elements: keep,
      selectedId: keep.some((e) => e.id === s.selectedId) ? s.selectedId : null,
      fabric: GARMENTS[id] && FABRICS.find((f) => f.id === s.fabric)?.suits.includes(id) ? s.fabric : defaultFabric(id),
    }));
  };

  /* ───────── artwork handling ───────── */
  const artworkBytes = artworks.reduce((n, a) => n + a.size, 0);

  const onFiles = useCallback(
    async (list: FileList | File[], targetElementId?: string) => {
      const files = Array.from(list);
      const errs: string[] = [];
      const next: StagedArtwork[] = [];
      let budget = artworkBytes + staged.reduce((n, s) => n + s.file.size, 0);
      let count = artworks.length + staged.length;
      for (const file of files) {
        if (count >= MAX_ARTWORK_FILES) {
          errs.push(`You can add up to ${MAX_ARTWORK_FILES} artwork files per configuration.`);
          break;
        }
        const chk = await checkFile(file, ["png", "jpg", "svg"]);
        if (!chk.ok) {
          errs.push(chk.error!);
          continue;
        }
        if (budget + file.size > MAX_TOTAL_BYTES - PREVIEW_RESERVE) {
          errs.push(`Adding “${file.name}” would exceed the combined upload limit of ${formatBytes(MAX_TOTAL_BYTES - PREVIEW_RESERVE)}. Compress or remove other files first.`);
          continue;
        }
        try {
          const meta = await readArtwork(file);
          next.push({ id: uid("st"), file, ...meta, targetElementId });
          budget += file.size;
          count += 1;
        } catch {
          errs.push(`“${file.name}” couldn't be read as an image. Try re-exporting it.`);
        }
      }
      setErrors(errs);
      if (next.length) setStaged((s) => [...s, ...next]);
    },
    [artworkBytes, artworks.length, staged],
  );

  const commitStaged = (id: string) => {
    const s = staged.find((x) => x.id === id);
    if (!s) return;
    const art: Artwork = {
      id: uid("art"),
      name: s.file.name,
      mime: s.file.type || (s.file.name.toLowerCase().endsWith(".svg") ? "image/svg+xml" : "image/png"),
      size: s.file.size,
      dataUrl: s.dataUrl,
      w: s.w,
      h: s.h,
      file: s.file,
    };
    setArtworks((a) => [...a, art]);
    setStaged((x) => x.filter((y) => y.id !== id));
    if (s.targetElementId) {
      setState((st) => ({
        ...st,
        elements: st.elements.map((e) => (e.id === s.targetElementId ? { ...e, artworkId: art.id } : e)),
      }));
    } else {
      // convenience: apply to the selected element if it is still waiting for artwork
      setState((st) => {
        const sel = st.elements.find((e) => e.id === st.selectedId);
        if (sel && !sel.artworkId) return { ...st, elements: st.elements.map((e) => (e.id === sel.id ? { ...e, artworkId: art.id } : e)) };
        return st;
      });
    }
  };

  const replaceArtwork = async (id: string, file: File) => {
    const chk = await checkFile(file, ["png", "jpg", "svg"]);
    if (!chk.ok) return setErrors([chk.error!]);
    const old = artworks.find((a) => a.id === id);
    if (artworkBytes - (old?.size ?? 0) + file.size > MAX_TOTAL_BYTES - PREVIEW_RESERVE)
      return setErrors([`That file would exceed the combined upload limit of ${formatBytes(MAX_TOTAL_BYTES - PREVIEW_RESERVE)}.`]);
    try {
      const meta = await readArtwork(file);
      setErrors([]);
      setArtworks((list) =>
        list.map((a) =>
          a.id === id
            ? { ...a, name: file.name, mime: file.type || a.mime, size: file.size, file, dataUrl: meta.dataUrl, w: meta.w, h: meta.h }
            : a,
        ),
      );
    } catch {
      setErrors([`“${file.name}” couldn't be read as an image. Try re-exporting it.`]);
    }
  };

  const removeArtwork = (id: string) => {
    setArtworks((a) => a.filter((x) => x.id !== id));
    setState((s) => ({ ...s, elements: s.elements.map((e) => (e.artworkId === id ? { ...e, artworkId: null } : e)) }));
  };

  /* ───────── branding elements ───────── */
  const branding: BrandingApi = {
    artworks,
    staged,
    errors,
    clearErrors: () => setErrors([]),
    addElement: (placementId: string, method: MethodId) => {
      const p = getPlacement(state.garment, placementId);
      if (!p) return;
      const el: BrandElement = { id: uid("el"), placementId, method, artworkId: null, scale: 0.7, ox: 0, oy: 0 };
      setState((s) => ({ ...s, elements: [...s.elements, el], selectedId: el.id, view: p.view }));
    },
    updateElement: (id, p) => setState((s) => ({ ...s, elements: s.elements.map((e) => (e.id === id ? { ...e, ...p } : e)) })),
    removeElement: (id) => setState((s) => ({ ...s, elements: s.elements.filter((e) => e.id !== id), selectedId: s.selectedId === id ? null : s.selectedId })),
    selectElement: (id) => {
      setState((s) => {
        const el = s.elements.find((e) => e.id === id);
        const p = el ? getPlacement(s.garment, el.placementId) : undefined;
        return { ...s, selectedId: id, view: p ? p.view : s.view };
      });
    },
    onFiles: (f, t) => void onFiles(f, t),
    commitStaged,
    discardStaged: (id) => setStaged((x) => x.filter((y) => y.id !== id)),
    replaceArtwork: (id, f) => void replaceArtwork(id, f),
    removeArtwork,
  };

  const moveElement = useCallback((id: string, ox: number, oy: number) => {
    setState((s) => ({ ...s, elements: s.elements.map((e) => (e.id === id ? { ...e, ox, oy } : e)) }));
  }, []);
  const selectOnStage = useCallback((id: string | null) => {
    setState((s) => ({ ...s, selectedId: id }));
    if (id) setStep((cur) => (cur === "branding" || cur === "review" ? cur : "branding"));
  }, []);

  const reset = () => {
    if (!resetArmed) {
      setResetArmed(true);
      resetTimer.current = setTimeout(() => setResetArmed(false), 4000);
      return;
    }
    if (resetTimer.current) clearTimeout(resetTimer.current);
    setResetArmed(false);
    setState({ ...DEFAULT_STATE, garment: state.garment, fabric: defaultFabric(state.garment) });
    setArtworks([]);
    setStaged([]);
    setErrors([]);
    setNotice("Configuration reset.");
    setStep("garment");
  };

  const getPreviews = async () => {
    const [f, b] = await Promise.all([svgToJpeg(frontRef.current), svgToJpeg(backRef.current)]);
    return [f, b].filter((x): x is Blob => !!x);
  };

  const stepIndex = STEPS.findIndex((s) => s.id === step);
  const toggleSize = (s: SizeId) =>
    setState((st) => ({ ...st, sizes: st.sizes.includes(s) ? st.sizes.filter((x) => x !== s) : SIZES.filter((x) => x === s || st.sizes.includes(x)) }));

  const stageSummary = useMemo(() => `${g.name} · ${colour.name} · ${fabric.name}`, [g.name, colour.name, fabric.name]);

  return (
    <div className="block bg-carbon lg:grid lg:grid-cols-[minmax(0,1.1fr)_minmax(420px,0.9fr)]">
      {/* ───────── Stage ───────── */}
      <div className="sticky top-[72px] z-20 flex h-[44svh] min-h-[280px] flex-col overflow-hidden border-b border-bone/10 bg-[#2a2a27] lg:h-[calc(100svh-72px)] lg:self-start lg:border-b-0 lg:border-r">
        <div className="hairlines-dark pointer-events-none absolute inset-0 opacity-70" aria-hidden="true" />
        <div className="relative z-10 flex items-center justify-between gap-3 px-4 pt-3 sm:px-6 sm:pt-5">
          <div role="group" aria-label="Garment view" className="flex border border-bone/30">
            {(["front", "back"] as ViewId[]).map((v) => (
              <button
                key={v}
                type="button"
                aria-pressed={state.view === v}
                onClick={() => patch({ view: v })}
                className={cn(
                  "label min-h-11 px-5 transition-colors",
                  state.view === v ? "bg-bone text-carbon" : "text-bone hover:bg-bone/10",
                )}
              >
                {v}
              </button>
            ))}
          </div>
          <div className="flex items-center gap-2">
            <button
              type="button"
              aria-pressed={guides}
              onClick={() => setGuides((x) => !x)}
              className={cn("label min-h-11 border px-3 transition-colors", guides ? "border-bone bg-bone/10" : "border-bone/30 text-ash")}
            >
              Guides
            </button>
            <button type="button" onClick={reset} className={cn("label min-h-11 border px-3 transition-colors", resetArmed ? "border-[#b4503f] bg-[#b4503f]/20" : "border-bone/30 hover:bg-bone/10")}>
              {resetArmed ? "Confirm reset" : "Reset"}
            </button>
          </div>
        </div>

        <div className="relative z-10 flex min-h-0 flex-1 items-center justify-center px-4 py-2 sm:px-10">
          <div key={state.garment} className="flex h-full max-h-full w-full items-center justify-center [animation:fade-in_.6s_ease_both]">
            <GarmentPreview
              garment={state.garment}
              colour={state.colour}
              view={state.view}
              elements={state.elements}
              artworks={artworks}
              selectedId={state.selectedId}
              guides={guides && step === "branding"}
              interactive
              onSelect={selectOnStage}
              onMove={moveElement}
              className="h-full max-h-full w-auto max-w-full drop-shadow-[0_30px_40px_rgba(0,0,0,.35)]"
            />
          </div>
        </div>

        <div className="relative z-10 flex items-end justify-between gap-4 px-4 pb-3 sm:px-6 sm:pb-5">
          <p className="label text-bone/80">{stageSummary}</p>
          <p className="label hidden text-right text-ash sm:block">Placement preview — not a production simulation</p>
        </div>
      </div>

      {/* hidden export renders (front + back) for enquiry attachments */}
      <div className="hidden" aria-hidden="true">
        <GarmentPreview svgRef={frontRef} garment={state.garment} colour={state.colour} view="front" elements={state.elements} artworks={artworks} />
        <GarmentPreview svgRef={backRef} garment={state.garment} colour={state.colour} view="back" elements={state.elements} artworks={artworks} />
      </div>

      {/* ───────── Panel ───────── */}
      <div ref={panelTop} className="scroll-mt-[calc(72px+44svh)] lg:scroll-mt-[72px]">
        <div role="tablist" aria-label="Configuration steps" className="no-scrollbar flex overflow-x-auto border-b border-bone/15">
          {STEPS.map((s, i) => (
            <button
              key={s.id}
              role="tab"
              type="button"
              id={`tab-${s.id}`}
              aria-selected={step === s.id}
              aria-controls="step-panel"
              onClick={() => goStep(s.id)}
              className={cn(
                "label relative min-h-14 shrink-0 px-5 transition-colors sm:px-6",
                step === s.id ? "text-bone" : "text-ash hover:text-bone",
              )}
            >
              <span className="mr-2 text-earth">{i + 1}</span>
              {s.label}
              <span className={cn("absolute inset-x-5 bottom-0 h-px bg-earth transition-transform duration-500 sm:inset-x-6", step === s.id ? "scale-x-100" : "scale-x-0")} />
            </button>
          ))}
        </div>

        <div id="step-panel" role="tabpanel" aria-labelledby={`tab-${step}`} className="p-5 pb-10 sm:p-8">
          {notice && (
            <p role="status" className="mb-6 flex items-start justify-between gap-4 border border-bone/25 p-3 text-sm">
              <span>{notice}</span>
              <button type="button" className="ulink label shrink-0 py-1" onClick={() => setNotice(null)}>
                Dismiss
              </button>
            </p>
          )}

          {step === "garment" && (
            <div>
              <h2 className="display display-md">Choose a garment</h2>
              <p className="mt-3 max-w-md text-bone/70">Start with the silhouette. You can switch at any time — compatible branding carries across.</p>
              <div className="mt-6 grid grid-cols-2 gap-3">
                {GARMENT_ORDER.map((id) => (
                  <button
                    key={id}
                    type="button"
                    aria-pressed={state.garment === id}
                    onClick={() => setGarment(id)}
                    className={cn(
                      "group flex flex-col border p-3 text-left transition-colors",
                      state.garment === id ? "border-earth bg-carbon-2" : "border-bone/20 hover:border-bone/60",
                    )}
                  >
                    <span className="flex aspect-[5/4] items-center justify-center bg-[#2a2a27]">
                      <GarmentPreview garment={id} colour={state.colour} view="front" className="h-[92%] w-auto transition-transform duration-500 group-hover:scale-105" />
                    </span>
                    <span className="mt-3 font-medium">{GARMENTS[id].name}</span>
                    <span className="mt-1 text-sm text-ash">{GARMENTS[id].blurb}</span>
                  </button>
                ))}
              </div>
            </div>
          )}

          {step === "material" && (
            <div className="space-y-10">
              <section aria-labelledby="col-h">
                <h2 id="col-h" className="display display-md">
                  Colour
                </h2>
                <p className="mt-2 text-bone/70">
                  Selected: <span className="text-bone">{colour.name}</span>
                </p>
                <div role="radiogroup" aria-labelledby="col-h" className="mt-5 grid grid-cols-3 gap-3 sm:grid-cols-5">
                  {COLOURS.map((c) => (
                    <button
                      key={c.id}
                      type="button"
                      role="radio"
                      aria-checked={state.colour === c.id}
                      onClick={() => patch({ colour: c.id })}
                      className={cn("group flex flex-col items-start gap-2 border p-2 text-left transition-colors", state.colour === c.id ? "border-earth" : "border-bone/20 hover:border-bone/60")}
                    >
                      <span className="block h-12 w-full border border-bone/10 transition-transform duration-500 group-hover:scale-[1.03]" style={{ background: c.hex }} />
                      <span className="text-[0.8rem] leading-tight">{c.name}</span>
                    </button>
                  ))}
                </div>
              </section>

              <section aria-labelledby="fab-h">
                <h2 id="fab-h" className="display display-md">
                  Fabric
                </h2>
                <div role="radiogroup" aria-labelledby="fab-h" className="mt-5 space-y-3">
                  {FABRICS.map((f) => {
                    const on = state.fabric === f.id;
                    return (
                      <div key={f.id} className={cn("border transition-colors", on ? "border-earth bg-carbon-2" : "border-bone/20")}>
                        <button type="button" role="radio" aria-checked={on} onClick={() => patch({ fabric: f.id })} className="w-full p-4 text-left">
                          <span className="flex items-center justify-between gap-3">
                            <span className="font-medium">{f.name}</span>
                            <span aria-hidden="true" className={cn("h-3 w-3 rounded-full border", on ? "border-earth bg-earth" : "border-bone/50")} />
                          </span>
                          {on && (
                            <span className="mt-2 block">
                              <span className="block text-sm text-bone/80">{f.description}</span>
                              <span className="mt-3 flex flex-wrap gap-2">
                                {f.traits.map((t) => (
                                  <span key={t} className="label border border-bone/20 px-2 py-1 text-ash">
                                    {t}
                                  </span>
                                ))}
                              </span>
                            </span>
                          )}
                        </button>
                        {on && f.id === "custom" && (
                          <div className="px-4 pb-4">
                            <label htmlFor="custom-fab" className="label text-ash">
                              Fabric reference
                            </label>
                            <textarea
                              id="custom-fab"
                              className="field mt-1 min-h-24 text-bone"
                              maxLength={500}
                              value={state.customFabric}
                              onChange={(e) => patch({ customFabric: e.target.value })}
                              placeholder="Composition, weight, or a swatch you plan to send"
                            />
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
                <p className="mt-4 text-sm text-ash">
                  Fabric options are starting points for the conversation. Availability, weights and suitability are confirmed for each project. Fabric choice is recorded in your enquiry but doesn&apos;t change the preview.
                </p>
              </section>
            </div>
          )}

          {step === "branding" && (
            <div>
              <h2 className="display display-md">Branding</h2>
              <p className="mt-3 mb-8 max-w-md text-bone/70">Place logos, graphics and labels. Use the Front / Back toggle on the preview to see each side.</p>
              <BrandingPanel state={state} api={branding} />
            </div>
          )}

          {step === "production" && (
            <div className="space-y-8">
              <div>
                <h2 className="display display-md">Production notes</h2>
                <p className="mt-3 max-w-md text-bone/70">Planning details help us scope the brief. Minimums, pricing and timelines are confirmed after review.</p>
              </div>
              <div>
                <label htmlFor="qty" className="label text-ash">
                  Estimated order quantity (pieces)
                </label>
                <input
                  id="qty"
                  type="number"
                  inputMode="numeric"
                  min={1}
                  step={1}
                  className="field mt-1 text-bone"
                  value={state.quantity}
                  placeholder="e.g. 250"
                  onChange={(e) => patch({ quantity: e.target.value.replace(/[^\d]/g, "").slice(0, 7) })}
                />
              </div>
              <fieldset>
                <legend className="label text-ash">Size range</legend>
                <div className="mt-2 flex flex-wrap gap-2">
                  {SIZES.map((s) => (
                    <button
                      key={s}
                      type="button"
                      aria-pressed={state.sizes.includes(s)}
                      onClick={() => toggleSize(s)}
                      className={cn("min-h-11 min-w-14 border px-4 text-sm transition-colors", state.sizes.includes(s) ? "border-bone bg-bone text-carbon" : "border-bone/30 hover:border-bone")}
                    >
                      {s}
                    </button>
                  ))}
                </div>
                <p className="mt-2 text-sm text-ash">Selected: {compressSizes(state.sizes)}</p>
              </fieldset>
              <div>
                <label htmlFor="notes" className="label text-ash">
                  Additional production notes
                </label>
                <textarea
                  id="notes"
                  className="field mt-1 text-bone"
                  maxLength={2000}
                  value={state.notes}
                  onChange={(e) => patch({ notes: e.target.value })}
                  placeholder="Fit references, trims, packaging, delivery window, anything we should know"
                />
                <p className="mt-1 text-right text-xs text-ash">{state.notes.length}/2000</p>
              </div>
            </div>
          )}

          {step === "review" && (
            <div>
              <h2 className="display display-md">Review &amp; send</h2>
              <p className="mt-3 mb-8 max-w-md text-bone/70">Check the summary, edit anything that needs changing, then send it to us.</p>
              <ReviewPanel
                state={state}
                artworks={artworks}
                onEdit={goStep}
                getPreviews={getPreviews}
                onReset={() => {
                  setState({ ...DEFAULT_STATE, garment: state.garment, fabric: defaultFabric(state.garment) });
                  setArtworks([]);
                  setStaged([]);
                  setStep("garment");
                }}
              />
            </div>
          )}

          <div className="mt-10 flex items-center justify-between border-t border-bone/15 pt-6">
            <button type="button" className="btn btn-line-bone btn-sm" disabled={stepIndex === 0} onClick={() => goStep(STEPS[stepIndex - 1].id)}>
              <span aria-hidden="true">←</span>
              <span>Back</span>
            </button>
            {stepIndex < STEPS.length - 1 && (
              <button type="button" className="btn btn-bone btn-sm" onClick={() => goStep(STEPS[stepIndex + 1].id)}>
                <span>{STEPS[stepIndex + 1].label}</span>
                <span className="arrow" aria-hidden="true">→</span>
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
