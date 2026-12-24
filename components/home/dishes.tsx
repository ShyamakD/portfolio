"use client";

/* Ink-outlined dishes. Each one is built from layers that separate when open.
   Scatter is seeded so server and client output match. */
import styles from "./home.module.css";

const INK = "#17120f";
const line = { stroke: INK, strokeWidth: 5, strokeLinejoin: "round", strokeLinecap: "round" } as const;

function seeded(seed: number) {
  let s = seed;
  return () => {
    s = (s * 16807) % 2147483647;
    return (s - 1) / 2147483646;
  };
}

const f = (n: number) => n.toFixed(1);

type Area = { x: number; y: number; w: number; h: number; round?: boolean };

function scatter(seed: number, count: number, a: Area) {
  const r = seeded(seed);
  return Array.from({ length: count }, () => {
    const turn = r() * 360;
    if (a.round) {
      const d = Math.sqrt(r());
      const t = r() * Math.PI * 2;
      return { x: a.x + Math.cos(t) * d * a.w, y: a.y + Math.sin(t) * d * a.h, turn, v: r() };
    }
    return { x: a.x + r() * a.w, y: a.y + r() * a.h, turn, v: r() };
  });
}

function Sev({ seed, count, area, size = 16 }: { seed: number; count: number; area: Area; size?: number }) {
  const d = scatter(seed, count, area)
    .map(({ x, y, turn, v }) => {
      const t = (turn * Math.PI) / 180;
      const dx = Math.cos(t) * size;
      const dy = Math.sin(t) * size;
      return `M${f(x - dx / 2)} ${f(y - dy / 2)}q${f(dx / 2 - dy * 0.3 * v)} ${f(dy / 2 + dx * 0.3 * v)} ${f(dx)} ${f(dy)}`;
    })
    .join("");
  return (
    <g fill="none" strokeLinecap="round">
      <path d={d} stroke="#9a5a08" strokeWidth="6.5" />
      <path d={d} stroke="#ffc933" strokeWidth="3.8" />
    </g>
  );
}

function Coriander({ seed, count, area }: { seed: number; count: number; area: Area }) {
  return scatter(seed, count, area).map(({ x, y, turn }, i) => (
    <path
      key={i}
      d="M0 9L-2 4L-8 5L-6 0L-9-4L-3-4L0-10L3-4L9-4L6 0L8 5L2 4Z"
      transform={`translate(${f(x)} ${f(y)}) rotate(${f(turn)})`}
      fill="#3f9a3a"
      stroke="#17431c"
      strokeWidth="1.8"
      strokeLinejoin="round"
    />
  ));
}

function Onion({ seed, count, area }: { seed: number; count: number; area: Area }) {
  return scatter(seed, count, area).map(({ x, y, turn, v }, i) => (
    <rect
      key={i}
      x="-6"
      y="-4"
      width="12"
      height="8"
      rx="2"
      transform={`translate(${f(x)} ${f(y)}) rotate(${f(turn)})`}
      fill={v > 0.4 ? "#fbeaf0" : "#d98bb0"}
      stroke="#7d3d5f"
      strokeWidth="1.6"
    />
  ));
}

type DishProps = { open: boolean };

function Plate({ children }: { children: React.ReactNode }) {
  return (
    <svg viewBox="0 0 400 400" aria-hidden="true">
      {children}
    </svg>
  );
}

type LayerProps = DishProps & {
  children: React.ReactNode;
  to?: string;
  from?: string;
  show?: "always" | "open" | "closed";
};

function Layer({ open, to = "none", from = "none", show = "always", children }: LayerProps) {
  const visible = show === "always" || (show === "open") === open;
  return (
    <g className={styles.layer} style={{ transform: open ? to : from, opacity: visible ? 1 : 0 }}>
      {children}
    </g>
  );
}

/* Tilt a flat, top-down layer and float it at height y in the opened stack. */
function float(cx: number, cy: number, sx: number, sy: number, y: number) {
  return `translate(${f(200 - cx * sx)}px, ${f(y - cy * sy)}px) scale(${sx}, ${sy})`;
}

/* Numbers match the recipe list beside the dish. */
function Badges({ open, at }: DishProps & { at: [number, number][] }) {
  return at.map(([x, y], i) => (
    <g key={i} className={styles.badge} style={{ opacity: open ? 1 : 0 }}>
      <path d={`M${x} ${y}H378`} stroke={INK} strokeWidth="4" strokeDasharray="1 8" strokeLinecap="round" />
      <circle cx="384" cy={y} r="18" fill="#c8210f" stroke={INK} strokeWidth="4" />
      <text x="384" y={y + 7} textAnchor="middle" fontSize="21" fontWeight="800" fill="#fff8e6">
        {i + 1}
      </text>
    </g>
  ));
}

export function VadaPav({ open }: DishProps) {
  return (
    <Plate>
      <Layer open={open} show="closed">
      <path d="M38 96L322 40L372 318L92 374Z" fill="#dcc99f" {...line} />
      <path d="M322 40L340 96L372 318L330 326Z" fill="#c2ab7c" {...line} />
      <g stroke="#8b7a58" strokeWidth="4" strokeLinecap="round">
        {[0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map((i) => (
          <path key={i} d={`M${60 + i * 5} ${114 + i * 25}l${i % 3 === 2 ? 70 : 118} -${i % 3 === 2 ? 14 : 23}M${212 + i * 5} ${84 + i * 25}l108 -21`} />
        ))}
      </g>
      </Layer>
      <Layer open={open} to="translate(100px, 92px) scale(0.5)">
        {/* Top half of the pav, tipped back so its soft inside shows */}
        <Layer open={open} to="translate(0, -28px)">
          <path d="M68 244C58 170 62 84 94 58C122 38 282 36 312 56C346 82 346 170 336 244Z" fill="#b8621f" {...line} />
          <path d="M96 60C130 46 270 44 302 58" fill="none" stroke="#e39a4c" strokeWidth="9" strokeLinecap="round" />
          <path d="M86 242C78 170 82 104 108 84C134 68 270 66 296 82C324 102 326 170 318 242Z" fill="#fff1cf" stroke="#8a4a16" strokeWidth="3" />
          <path d="M106 214C94 160 104 118 130 106C162 88 250 90 276 104C304 120 310 164 298 214C262 226 140 226 106 214Z" fill="#d3260f" />
          <g fill="#8f1508">
            {scatter(5, 26, { x: 202, y: 126, w: 84, h: 26, round: true }).map((p, i) => (
              <circle key={i} cx={f(p.x)} cy={f(p.y)} r={f(1.5 + p.v * 2.5)} />
            ))}
          </g>
        </Layer>
        {/* Dry garlic chutney */}
        <Layer open={open} to="translate(0, 200px)">
          <path d="M92 236C84 214 112 206 130 212C150 198 176 208 200 202C226 208 252 198 272 212C294 206 320 216 310 238C290 256 112 256 92 236Z" fill="#d3260f" stroke="#7d1206" strokeWidth="4" strokeLinejoin="round" />
          <g fill="#ff7a4d">
            {scatter(8, 22, { x: 202, y: 228, w: 92, h: 14, round: true }).map((p, i) => (
              <circle key={i} cx={f(p.x)} cy={f(p.y)} r={f(1.5 + p.v * 2.5)} />
            ))}
          </g>
        </Layer>
        {/* Batata vada: craggy fried batter */}
        <Layer open={open} to="translate(0, 134px)">
          <path d="M98 190C88 172 98 158 102 146C104 124 122 122 130 110C142 92 160 100 174 92C194 82 208 94 226 90C246 88 254 104 270 110C290 116 288 134 298 148C310 166 300 178 304 196C304 216 288 220 280 234C268 252 252 248 238 256C218 266 204 256 186 258C166 260 156 246 140 240C120 234 114 220 106 210C100 204 102 198 98 190Z" fill="#f0a11c" {...line} />
          <path d="M298 150C308 168 300 180 302 196C302 214 288 220 279 232C267 250 252 246 238 254C218 263 204 254 186 256C168 257 158 246 144 240C214 246 282 214 298 150Z" fill="#cf7612" />
          <path d="M120 164C124 138 146 118 180 112" fill="none" stroke="#ffd966" strokeWidth="14" strokeLinecap="round" />
          <path d="M206 109l12 1" fill="none" stroke="#ffd966" strokeWidth="12" strokeLinecap="round" />
          <path d="M150 170q12 -14 26 -2q4 10 -6 14M214 142q14 -12 26 2q2 8 -4 12M232 194q12 -12 24 0M176 208q12 -12 26 0q2 8 -4 10M196 170q8 -6 14 0M132 200q8 -7 15 1M262 160q7 -5 12 2" fill="none" stroke="#a8580a" strokeWidth="5" strokeLinecap="round" />
          <path d="M188 134l9 -5M158 146l7 5M222 172l9 3M156 222l8 -4M254 212l8 -5" fill="none" stroke="#4f8a22" strokeWidth="6" strokeLinecap="round" />
        </Layer>
        {/* Bottom half of the pav: pale sides, white cut face */}
        <Layer open={open} to="translate(0, 250px)">
          <path d="M62 240C60 224 78 220 98 228C140 246 262 246 304 228C324 220 342 224 340 240C346 290 344 330 312 344C276 356 126 356 90 344C58 330 56 290 62 240Z" fill="#dc9440" {...line} />
          <path d="M66 244C64 228 80 224 98 232C140 250 262 250 304 232C322 224 338 228 336 244C334 262 300 274 202 276C104 274 68 262 66 244Z" fill="#fff1cf" stroke="#8a4a16" strokeWidth="3" />
          <path d="M112 246C150 256 252 256 290 246C286 262 268 258 262 266C254 278 244 264 230 266C214 264 206 286 196 268C176 262 164 274 152 264C136 264 120 260 112 246Z" fill="#d3260f" />
          <path d="M88 316C116 332 170 336 214 334" fill="none" stroke="#f3bd72" strokeWidth="12" strokeLinecap="round" />
        </Layer>
        {/* Fried green chilli */}
        <Layer open={open} to="translate(-30px, -302px)">
          <path d="M328 176C338 214 322 262 284 292C264 308 240 318 220 318C248 302 268 280 280 250C290 226 296 200 304 178C308 166 324 164 328 176Z" fill="#3e9630" {...line} />
          <path d="M314 188C312 220 300 250 280 274" fill="none" stroke="#a4d86b" strokeWidth="7" strokeLinecap="round" />
          <path d="M317 170C318 154 326 144 340 138" fill="none" stroke={INK} strokeWidth="14" strokeLinecap="round" />
          <path d="M317 170C318 154 326 144 340 138" fill="none" stroke="#6aa83c" strokeWidth="6" strokeLinecap="round" />
        </Layer>
      </Layer>
      <Badges open={open} at={[[282, 50], [272, 248], [276, 306], [290, 362]]} />
    </Plate>
  );
}

function Pinwheel({ x, y, r, seed }: { x: number; y: number; r: number; seed: number }) {
  const rand = seeded(seed);
  const wobble = Array.from({ length: 12 }, () => 0.95 + rand() * 0.1);
  const at = (a: number, radius: number) => {
    const k = wobble[Math.floor(((a / (Math.PI * 2)) * 12) % 12)];
    return `${f(Math.cos(a) * radius * k)} ${f(Math.sin(a) * radius * 0.94 * k)}`;
  };
  const turns = 5;
  const steps = turns * 24;
  const spiral = Array.from({ length: steps }, (_, i) => at((i / 24) * Math.PI * 2, 4 + (i / steps) * (r - 8)));
  const edge = Array.from({ length: 24 }, (_, i) => at((i / 24) * Math.PI * 2, r));
  return (
    <g transform={`translate(${x} ${y}) rotate(${seed * 37})`} strokeLinejoin="round" strokeLinecap="round">
      <path d={`M${edge.join("L")}Z`} fill="#d89424" stroke={INK} strokeWidth="6" />
      <path d={`M${spiral.join("L")}`} fill="none" stroke="#24401a" strokeWidth="7.5" />
      <path d={`M${spiral.join("L")}`} fill="none" stroke="#6b8f2b" strokeWidth="2.4" />
      {scatter(seed + 50, 9, { x: 0, y: 0, w: r * 0.8, h: r * 0.8, round: true }).map((p, i) => (
        <ellipse key={i} rx="4.2" ry="2.5" fill="#fff0c4" stroke="#7a4d10" strokeWidth="1.4" transform={`translate(${f(p.x)} ${f(p.y)}) rotate(${f(p.turn)})`} />
      ))}
    </g>
  );
}

export function AluVadi({ open }: DishProps) {
  return (
    <Plate>
      <Layer open={open} show="closed">
        <g transform="rotate(9 200 200)">
          <rect x="62" y="18" width="276" height="364" rx="26" fill="#f6f3ea" {...line} strokeWidth="6" />
          <rect x="80" y="36" width="240" height="328" rx="16" fill="#e4dfd1" stroke="#b9b2a0" strokeWidth="3" />
        </g>
        <Pinwheel x={156} y={92} r={58} seed={3} />
        <Pinwheel x={274} y={128} r={56} seed={8} />
        <Pinwheel x={250} y={238} r={62} seed={12} />
        <Pinwheel x={142} y={314} r={56} seed={7} />
      </Layer>
      <Layer open={open} show="open" from="translate(-20px, -90px) scale(0.6)">
        <path d="M200 296C246 270 330 288 344 330C318 372 250 384 200 372C150 384 82 372 56 330C70 288 154 270 200 296Z" fill="#3f7a2c" {...line} />
        <path d="M200 296V370M200 312L120 304M200 312L280 304M200 330L84 332M200 330L316 332M200 346L122 362M200 346L278 362" stroke="#a9cf6a" strokeWidth="4" fill="none" strokeLinecap="round" />
      </Layer>
      <Layer open={open} show="open" from="translate(0, -40px) scale(0.7)">
        <path d="M74 236C80 204 146 212 188 204C240 196 318 206 326 234C332 268 262 272 212 270C150 276 70 270 74 236Z" fill="#d89424" {...line} />
        <path d="M104 232C136 218 176 224 206 218" fill="none" stroke="#f8c96a" strokeWidth="8" strokeLinecap="round" />
        {scatter(17, 22, { x: 200, y: 240, w: 100, h: 22, round: true }).map((p, i) => (
          <circle key={i} cx={f(p.x)} cy={f(p.y)} r={f(2 + p.v * 2.5)} fill={p.v > 0.5 ? "#a63a12" : "#7a4d10"} />
        ))}
      </Layer>
      <Layer open={open} to="translate(64px, -78px) scale(1.03)">
        <Pinwheel x={132} y={204} r={60} seed={5} />
      </Layer>
      <Layer open={open} show="open" from="translate(-60px, 170px)">
        {scatter(91, 20, { x: 200, y: 32, w: 84, h: 22, round: true }).map((p, i) => (
          <ellipse key={i} rx="8" ry="4.6" fill="#fff0c4" stroke="#7a4d10" strokeWidth="2.4" transform={`translate(${f(p.x)} ${f(p.y)}) rotate(${f(p.turn)})`} />
        ))}
      </Layer>
      <Badges open={open} at={[[296, 32], [268, 132], [334, 238], [350, 328]]} />
    </Plate>
  );
}

function Puri({ x, y, seed, open }: DishProps & { x: number; y: number; seed: number }) {
  const lift = (sx: number, sy: number, to: number) => `translate(0px, ${to - y}px) scale(${sx}, ${sy})`;
  return (
    <g transform={`translate(${x} ${y})`}>
      <Layer open={open} to={lift(2.5, 1.35, 312)}>
        <circle r="53" fill="#dc9a3d" {...line} />
        <path d="M-40-14A42 42 0 0 1 4-42" fill="none" stroke="#f6c877" strokeWidth="7" strokeLinecap="round" />
      </Layer>
      <Layer open={open} to={lift(2.6, 1.15, 196)}>
        <path d="M-32-10C-30-36 0-38 10-32C34-34 40-8 34 6C40 28 16 38 2 32C-18 42-42 20-32-10Z" fill="#fffaf0" stroke="#a8977a" strokeWidth="3" />
        <path d="M-22 14Q-6 2 4 18T26 12" fill="none" stroke="#a63a12" strokeWidth="7" strokeLinecap="round" />
      </Layer>
      <Layer open={open} to={lift(2.3, 1, 118)}>
        <Sev seed={seed + 21} count={seed === 0 ? 46 : 22} area={{ x: 0, y: -2, w: 24, h: 22, round: true }} size={13} />
      </Layer>
      <Layer open={open} to={lift(1.9, 1.3, 42)}>
        <Coriander seed={seed + 40} count={2} area={{ x: 0, y: 0, w: 26, h: 26, round: true }} />
        {scatter(seed + 70, seed === 0 ? 11 : 5, { x: 0, y: 0, w: 27, h: 27, round: true }).map((p, n) => (
          <ellipse key={n} cx={f(p.x)} cy={f(p.y)} rx="6" ry="5.4" fill="#d81f45" stroke="#6d0a20" strokeWidth="2" />
        ))}
      </Layer>
    </g>
  );
}

export function Spdp({ open }: DishProps) {
  const puris = [
    [200, 94], [294, 146], [290, 256], [200, 308], [106, 254], [108, 146],
  ];
  return (
    <Plate>
      <Layer open={open} show="closed">
        <circle cx="200" cy="200" r="186" fill="#2c57a0" {...line} strokeWidth="6" />
        <circle cx="200" cy="200" r="158" fill="#234680" stroke="#7fa4de" strokeWidth="4" />
      </Layer>
      {puris.map(([x, y], i) => (
        <Layer key={i} open={open} show={i === 0 ? "always" : "closed"}>
          <Puri x={x} y={y} seed={i} open={open && i === 0} />
        </Layer>
      ))}
      <Badges open={open} at={[[262, 42], [284, 118], [298, 200], [338, 312]]} />
    </Plate>
  );
}

export function ChanaPuri({ open }: DishProps) {
  return (
    <Plate>
      <Layer open={open} to={float(200, 200, 0.86, 0.3, 338)}>
      <circle cx="200" cy="200" r="186" fill="#f8f6f0" {...line} strokeWidth="6" />
      <circle cx="200" cy="200" r="142" fill="none" stroke="#cfd3dc" strokeWidth="3" />
      {Array.from({ length: 14 }, (_, i) => (
        <g key={i} transform={`rotate(${i * (360 / 14)} 200 200) translate(200 36)`}>
          <path d="M-26 6Q-12-8 0 2T26 2" fill="none" stroke="#8c98a8" strokeWidth="3" />
          <path d="M0-10L5-2L13 0L5 5L0 13L-5 5L-13 0L-5-2Z" fill="#2f58c4" />
        </g>
      ))}
      </Layer>
      <Layer open={open} to={float(210, 154, 0.86, 0.44, 246)}>
      {[[136, 128, 4], [234, 112, 9], [284, 196, 15]].map(([x, y, s]) => (
        <g key={s}>
          <circle cx={x} cy={y} r="78" fill="#a9b545" {...line} />
          <circle cx={x} cy={y} r="67" fill="none" stroke="#dba543" strokeWidth="6" strokeDasharray="42 13 70 20" />
          {scatter(s, 13, { x, y, w: 58, h: 58, round: true }).map((p, i) => (
            <circle key={i} cx={f(p.x)} cy={f(p.y)} r={f(4 + p.v * 8)} fill={p.v > 0.5 ? "#6f8f2c" : "#d6cd70"} />
          ))}
        </g>
      ))}
      </Layer>
      <Layer open={open} to={float(164, 264, 1, 0.5, 136)}>
      <circle cx="164" cy="264" r="94" fill="#efe6d5" {...line} strokeWidth="6" />
      <circle cx="164" cy="264" r="79" fill="#d9541b" stroke="#7c260a" strokeWidth="4" />
      <path d="M104 236A66 66 0 0 1 150 200" fill="none" stroke="#f79a4d" strokeWidth="8" strokeLinecap="round" />
      </Layer>
      <Layer open={open} to={float(160, 268, 1.1, 0.62, 44)}>
      {[[118, 252], [146, 230], [178, 220], [208, 240], [142, 268], [172, 256], [204, 276], [120, 290], [154, 302], [186, 304], [218, 262], [176, 330], [138, 326], [98, 268]].map(([x, y], i) => (
        <g key={i} transform={`translate(${x} ${y}) rotate(${i * 50})`}>
          <path d="M-13 0C-13-13 10-15 13-3C15 11-10 14-13 0Z" fill="#eda93a" stroke="#6b2c08" strokeWidth="3" />
          <path d="M-5-5q5-4 9-1" fill="none" stroke="#ffe09a" strokeWidth="3" strokeLinecap="round" />
        </g>
      ))}
      <Coriander seed={33} count={5} area={{ x: 164, y: 264, w: 60, h: 60, round: true }} />
      </Layer>
      <Badges open={open} at={[[284, 44], [298, 136], [334, 240], [362, 338]]} />
    </Plate>
  );
}

export function Misal({ open }: DishProps) {
  const spin = (deg: number) =>
    `translate(200px, 200px) rotate(${deg}deg) translate(-200px, -200px)`;
  return (
    <Plate>
      <Layer open={open} from={spin(-7)} to={spin(0)}>
        <Layer open={open} show="closed">
        <rect x="16" y="50" width="368" height="300" rx="36" fill="#cdd5d8" {...line} strokeWidth="6" />
        <path d="M34 90Q34 66 60 66H200" fill="none" stroke="#fff" strokeWidth="6" strokeLinecap="round" />
        <rect x="36" y="70" width="126" height="94" rx="22" fill="#a7b1b5" {...line} />
        <rect x="36" y="182" width="126" height="148" rx="22" fill="#a7b1b5" {...line} />
        </Layer>
        <Layer open={open} to={float(98, 256, 1.35, 0.78, 336)}>
        {[190, 256].map((y) => (
          <g key={y}>
            <rect x="46" y={y} width="104" height="66" rx="19" fill="#d27a28" {...line} />
            <path d={`M62 ${y + 19}Q92 ${y + 8} 122 ${y + 14}`} fill="none" stroke="#f7b768" strokeWidth="9" strokeLinecap="round" />
          </g>
        ))}
        </Layer>
        <Layer open={open} to={float(271, 200, 1.3, 0.42, 220)}>
        <rect x="178" y="70" width="186" height="260" rx="26" fill="#c93410" {...line} />
        <path d="M194 110Q194 86 220 86H310" fill="none" stroke="#f27a35" strokeWidth="8" strokeLinecap="round" />
        {scatter(29, 26, { x: 202, y: 122, w: 138, h: 184 }).map((p, i) => (
          <ellipse key={i} cx={f(p.x)} cy={f(p.y)} rx="6" ry="13" fill={p.v > 0.45 ? "#e8b04a" : "#ee6a24"} stroke="#7c1f06" strokeWidth="2.5" />
        ))}
        </Layer>
        <Layer open={open} to={float(271, 211, 1.2, 0.36, 44)}>
        <Sev seed={5} count={105} area={{ x: 196, y: 112, w: 150, h: 198 }} size={25} />
        <Coriander seed={9} count={15} area={{ x: 200, y: 116, w: 142, h: 190 }} />
        </Layer>
        <Layer open={open} show="closed">
        <Onion seed={6} count={26} area={{ x: 200, y: 116, w: 142, h: 190 }} />
        </Layer>
        <Layer open={open} to={float(100, 118, 1.6, 1, 124)}>
        <Onion seed={14} count={44} area={{ x: 100, y: 118, w: 48, h: 32, round: true }} />
        <g transform="translate(66 104) rotate(-28)">
          <path d="M-26 0A26 26 0 0 1 26 0Z" fill="#f4e04a" {...line} strokeWidth="4" />
          <path d="M0-3V-20M-6-3L-17-12M6-3L17-12" stroke="#fffbd0" strokeWidth="3" />
        </g>
        </Layer>
      </Layer>
      <Badges open={open} at={[[300, 44], [288, 124], [328, 220], [282, 336]]} />
    </Plate>
  );
}
