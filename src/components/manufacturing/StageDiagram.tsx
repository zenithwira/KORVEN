/** Line diagrams for each production stage. Strokes draw in when an ancestor receives `.is-in`. */
const base = { fill: "none", stroke: "currentColor", strokeWidth: 1.4, strokeLinecap: "round", strokeLinejoin: "round" } as const;

function D({ d, delay = 0, dash, w }: { d: string; delay?: number; dash?: string; w?: number }) {
  return <path d={d} pathLength={1} className="draw" style={{ ["--d" as string]: `${delay}s` }} {...base} strokeWidth={w ?? 1.4} strokeDasharray={undefined} data-dash={dash} />;
}
const T = ({ x, y, children, anchor = "start" }: { x: number; y: number; children: string; anchor?: "start" | "middle" | "end" }) => (
  <text x={x} y={y} textAnchor={anchor} fontFamily="ui-monospace, monospace" fontSize="8" letterSpacing="1" fill="currentColor" opacity=".75">
    {children}
  </text>
);

export function StageDiagram({ id }: { id: string }) {
  return (
    <svg viewBox="0 0 280 180" role="img" aria-label={`${id} diagram`} className="h-auto w-full">
      {id === "design" && (
        <>
          <D d="M96 30 L70 40 L40 84 L62 100 L76 86 L76 150 L204 150 L204 86 L218 100 L240 84 L210 40 L184 30 C170 44 110 44 96 30 Z" />
          <D d="M76 164 H204 M76 160 V168 M204 160 V168" delay={0.5} w={1} />
          <D d="M226 30 V150 M222 30 H230 M222 150 H230" delay={0.7} w={1} />
          <D d="M96 20 H184 M96 16 V24 M184 16 V24" delay={0.9} w={1} />
          <T x={140} y={176} anchor="middle">BODY WIDTH</T>
          <T x={236} y={94}>LENGTH</T>
          <T x={140} y={14} anchor="middle">NECK / SHOULDER</T>
        </>
      )}
      {id === "fabric" && (
        <>
          {[0, 1, 2].map((i) => (
            <g key={i} transform={`translate(${24 + i * 88} 24)`}>
              <rect x="0" y="0" width="72" height="100" {...base} strokeWidth={1} className="draw" pathLength={1} style={{ ["--d" as string]: `${i * 0.25}s` }} />
              {[...Array(7)].map((_, r) => (
                <path key={r} d={`M6 ${14 + r * 12} q6 -6 12 0 t12 0 t12 0 t12 0 t12 0`} pathLength={1} className="draw" style={{ ["--d" as string]: `${0.3 + i * 0.25 + r * 0.05}s` }} {...base} strokeWidth={0.9 + i * 0.5} />
              ))}
            </g>
          ))}
          <T x={60} y={146} anchor="middle">JERSEY</T>
          <T x={148} y={146} anchor="middle">TERRY</T>
          <T x={236} y={146} anchor="middle">FLEECE</T>
          <D d="M24 160 H256" delay={0.9} w={1} />
          <D d="M24 156 V164 M140 156 V164 M256 156 V164" delay={1} w={1} />
          <T x={24} y={176}>LIGHTER</T>
          <T x={256} y={176} anchor="end">HEAVIER</T>
        </>
      )}
      {id === "pattern" && (
        <>
          <D d="M30 24 H110 L120 40 V150 H30 Z" />
          <D d="M70 40 V134 M70 40 l-4 8 M70 40 l4 8 M70 134 l-4 -8 M70 134 l4 -8" delay={0.4} w={1} />
          <D d="M150 24 C190 24 220 40 240 70 L222 150 H150 Z" delay={0.2} />
          <D d="M186 40 V134 M186 40 l-4 8 M186 40 l4 8 M186 134 l-4 -8 M186 134 l4 -8" delay={0.6} w={1} />
          <D d="M30 70 h5 M30 100 h5 M120 70 h-5 M222 100 h-5" delay={0.8} w={1.6} />
          <T x={70} y={166} anchor="middle">FRONT</T>
          <T x={186} y={166} anchor="middle">SLEEVE</T>
        </>
      )}
      {id === "stitching" && (
        <>
          <T x={20} y={40}>STRAIGHT</T>
          <T x={20} y={86}>COVERSTITCH</T>
          <T x={20} y={132}>OVERLOCK</T>
          <path d="M110 36 H260" {...base} strokeDasharray="6 5" className="draw-soft" />
          <path d="M110 80 H260 M110 90 H260" {...base} strokeDasharray="6 5" />
          <D d="M110 132 l8 -8 l8 16 l8 -16 l8 16 l8 -16 l8 16 l8 -16 l8 16 l8 -16 l8 16 l8 -16 l8 16 l8 -16 l8 16 l8 -16" delay={0.5} w={1.2} />
          <D d="M110 150 H260" delay={0.7} w={1} />
        </>
      )}
      {id === "branding" && (
        <>
          <D d="M20 20 H120 V120 H20 Z" w={1} />
          <D d="M70 10 V130 M10 70 H130" delay={0.3} w={1} />
          <circle cx="70" cy="70" r="26" pathLength={1} className="draw" style={{ ["--d" as string]: "0.5s" }} {...base} />
          <D d="M56 80 L70 52 L84 80 M60 72 H80" delay={0.8} />
          <D d="M160 24 H260 V116 H160 Z" delay={0.3} w={1} />
          {[...Array(9)].map((_, i) => (
            <path key={i} d={`M${172 + i * 9} 44 L${180 + i * 9} 96`} pathLength={1} className="draw" style={{ ["--d" as string]: `${0.8 + i * 0.07}s` }} {...base} strokeWidth={1} />
          ))}
          <T x={70} y={150} anchor="middle">SCREEN PRINT</T>
          <T x={210} y={150} anchor="middle">EMBROIDERY</T>
        </>
      )}
      {id === "inspection" && (
        <>
          <D d="M20 70 H260 V104 H20 Z" />
          {[...Array(25)].map((_, i) => (
            <path key={i} d={`M${20 + i * 10} 70 v${i % 5 === 0 ? 14 : 8}`} pathLength={1} className="draw" style={{ ["--d" as string]: `${0.3 + i * 0.02}s` }} {...base} strokeWidth={1} />
          ))}
          <D d="M40 36 l8 8 l16 -18" delay={0.9} w={2} />
          <D d="M110 36 l8 8 l16 -18" delay={1.1} w={2} />
          <D d="M180 36 l8 8 l16 -18" delay={1.3} w={2} />
          <T x={20} y={130}>MEASUREMENTS</T>
          <T x={110} y={130}>SEAMS</T>
          <T x={180} y={130}>BRANDING</T>
          <T x={240} y={130}>FINISH</T>
        </>
      )}
      {id === "packaging" && (
        <>
          <D d="M40 70 L140 40 L240 70 L140 100 Z" />
          <D d="M40 70 V130 L140 160 L240 130 V70 M140 100 V160" delay={0.3} />
          <D d="M90 55 L190 85 M190 55 L90 85" delay={0.6} w={1} />
          <D d="M110 124 H170" delay={0.9} w={1} />
          <T x={140} y={176} anchor="middle">FOLD · LABEL · PACK</T>
        </>
      )}
    </svg>
  );
}
