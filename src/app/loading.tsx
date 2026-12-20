export default function Loading() {
  return (
    <div className="flex min-h-[70svh] items-center justify-center bg-carbon pt-24" role="status" aria-live="polite">
      <div className="w-40">
        <div className="h-px w-full overflow-hidden bg-bone/20">
          <span className="block h-full w-1/3 bg-earth [animation:load_1.2s_ease-in-out_infinite]" />
        </div>
        <p className="label mt-4 text-center text-ash">Loading</p>
      </div>
      <style>{`@keyframes load{0%{transform:translateX(-100%)}100%{transform:translateX(300%)}}`}</style>
    </div>
  );
}
