// Isometric drawing kit for the homepage map. World units: x runs right-down,
// y runs left-down, z runs up. Pure SVG, no state.
import type { ReactNode } from "react";

const U = 20;
const CX = U * 0.866;
const CY = U * 0.5;

export const BLOCK = 10;
export const PITCH = 12.6;

export type Pt = { x: number; y: number };
export const project = (x: number, y: number, z = 0): Pt => ({ x: (x - y) * CX, y: (x + y) * CY - z * U });
const p = (x: number, y: number, z = 0) => {
  const q = project(x, y, z);
  return `${q.x.toFixed(1)},${q.y.toFixed(1)}`;
};

type Tone = { t: string; l: string; r: string };
export const TONES = {
  pale: { t: "#E9F0FA", l: "#A9C2E6", r: "#6E93CC" },
  mid: { t: "#A9C4EC", l: "#5C88CB", r: "#335F9F" },
  deep: { t: "#3D659F", l: "#274A80", r: "#1A3562" },
  ink: { t: "#1B3563", l: "#132848", r: "#0E1F3B" },
  warm: { t: "#FFE3B0", l: "#F2BE6B", r: "#C98F3C" },
  leaf: { t: "#5E9C86", l: "#3C7765", r: "#2A5A4D" },
} satisfies Record<string, Tone>;
type ToneName = keyof typeof TONES;

type BoxProps = { x: number; y: number; z?: number; w: number; d: number; h: number; tone?: ToneName };

export function Box({ x, y, z = 0, w, d, h, tone = "mid" }: BoxProps) {
  const c = TONES[tone];
  return (
    <>
      <polygon fill={c.l} points={`${p(x, y + d, z)} ${p(x + w, y + d, z)} ${p(x + w, y + d, z + h)} ${p(x, y + d, z + h)}`} />
      <polygon fill={c.r} points={`${p(x + w, y + d, z)} ${p(x + w, y, z)} ${p(x + w, y, z + h)} ${p(x + w, y + d, z + h)}`} />
      <polygon fill={c.t} points={`${p(x, y, z + h)} ${p(x + w, y, z + h)} ${p(x + w, y + d, z + h)} ${p(x, y + d, z + h)}`} />
    </>
  );
}

/** Window grid on both visible faces. Which panes are lit is fixed, not random, so SSR matches. */
function Windows({ x, y, z = 0, w, d, h, cols = 3, rows = 4 }: BoxProps & { cols?: number; rows?: number }) {
  let lit = "";
  let dark = "";
  const quad = (a: string, b: string, c: string, e: string) => `M${a}L${b}L${c}L${e}Z`;
  for (let row = 0; row < rows; row++) {
    const z0 = z + (h * (row + 0.3)) / rows;
    const z1 = z + (h * (row + 0.78)) / rows;
    for (let col = 0; col < cols; col++) {
      const a = (col + 0.2) / cols;
      const b = (col + 0.8) / cols;
      const on = (row * 7 + col * 5 + Math.round(x * 3 + y)) % 4 === 0;
      const left = quad(p(x + w * a, y + d, z0), p(x + w * b, y + d, z0), p(x + w * b, y + d, z1), p(x + w * a, y + d, z1));
      const right = quad(p(x + w, y + d * a, z0), p(x + w, y + d * b, z0), p(x + w, y + d * b, z1), p(x + w, y + d * a, z1));
      if (on) lit += left;
      else dark += left;
      if ((row * 3 + col * 7) % 5 === 1) lit += right;
      else dark += right;
    }
  }
  return (
    <>
      <path d={dark} fill="#0C1B3A" opacity="0.42" />
      <path d={lit} fill="#FFD58A" />
    </>
  );
}

const Tower = (b: BoxProps & { cols?: number; rows?: number }) => (
  <>
    <Box {...b} />
    <Windows {...b} />
  </>
);

function Tree({ x, y, s = 1 }: { x: number; y: number; s?: number }) {
  const b = project(x, y);
  return (
    <>
      <ellipse cx={b.x} cy={b.y} rx={7 * s} ry={3.6 * s} fill="#0A1730" opacity="0.5" />
      <rect x={b.x - 1} y={b.y - 8 * s} width="2" height={8 * s} fill="#274A80" />
      <circle cx={b.x} cy={b.y - 13 * s} r={7 * s} fill="#3C7765" />
      <circle cx={b.x - 2 * s} cy={b.y - 15 * s} r={4.6 * s} fill="#5E9C86" />
    </>
  );
}

function Coins({ x, y, n, r = 0.95 }: { x: number; y: number; n: number; r?: number }) {
  const rx = r * U * 1.22;
  return (
    <>
      {Array.from({ length: n }, (_, i) => {
        const c = project(x, y, i * 0.42);
        return (
          <g key={i}>
            <path
              d={`M${c.x - rx},${c.y - 7}v7a${rx},${rx / 2} 0 0 0 ${rx * 2},0v-7z`}
              fill="#C98F3C"
            />
            <ellipse cx={c.x} cy={c.y - 7} rx={rx} ry={rx / 2} fill="#F2BE6B" />
            <ellipse cx={c.x} cy={c.y - 7} rx={rx * 0.68} ry={rx * 0.34} fill="none" stroke="#FFE3B0" strokeWidth="1.4" />
          </g>
        );
      })}
    </>
  );
}

/** Text lines drawn on the left face of a slab, so it reads as a page. */
function PageLines({ x, y, z, w, n }: { x: number; y: number; z: number; w: number; n: number }) {
  return (
    <>
      {Array.from({ length: n }, (_, i) => (
        <path
          key={i}
          d={`M${p(x + 0.4, y, z - i * 0.62)}L${p(x + w * (i === n - 1 ? 0.55 : 0.85), y, z - i * 0.62)}`}
          stroke={i === 0 ? "#2056A7" : "#7E9CC9"}
          strokeWidth={i === 0 ? 4 : 2.4}
        />
      ))}
    </>
  );
}

const line = (a: string, b: string, stroke = "#E9F0FA", w = 2) => (
  <path d={`M${a}L${b}`} stroke={stroke} strokeWidth={w} strokeLinecap="round" fill="none" />
);

/** One building per item id. x,y is the back corner of a 3.8-unit plot. */
const ART: Record<string, { top: number; draw: (x: number, y: number) => ReactNode }> = {
  leads: {
    top: 3.2,
    draw: (x, y) => (
      <>
        <Box x={x} y={y} w={3.8} d={3.2} h={2.4} tone="pale" />
        <polygon fill="#FFD58A" points={`${p(x + 0.4, y + 3.2, 0.1)} ${p(x + 3.4, y + 3.2, 0.1)} ${p(x + 3.4, y + 3.2, 1.3)} ${p(x + 0.4, y + 3.2, 1.3)}`} />
        {[0, 1, 2, 3, 4].map((i) => (
          <polygon
            key={i}
            fill={i % 2 ? "#E9F0FA" : "#2056A7"}
            points={`${p(x + i * 0.76, y + 3.2, 2.1)} ${p(x + (i + 1) * 0.76, y + 3.2, 2.1)} ${p(x + (i + 1) * 0.76, y + 4.1, 1.5)} ${p(x + i * 0.76, y + 4.1, 1.5)}`}
          />
        ))}
        <Box x={x + 0.5} y={y + 0.5} z={2.4} w={1.6} d={1.4} h={0.6} tone="mid" />
      </>
    ),
  },
  quotes: {
    top: 6.4,
    draw: (x, y) => (
      <>
        <Box x={x} y={y + 0.6} w={3.8} d={3} h={0.7} tone="deep" />
        <Box x={x + 0.3} y={y + 1.6} z={0.7} w={3.2} d={0.7} h={5} tone="pale" />
        <PageLines x={x + 0.3} y={y + 2.3} z={5} w={3.2} n={6} />
      </>
    ),
  },
  crm: {
    top: 4.6,
    draw: (x, y) => (
      <>
        <Tower x={x} y={y} w={1.7} d={3.4} h={4.2} tone="mid" cols={2} rows={4} />
        <Box x={x + 1.7} y={y + 1} z={2} w={0.9} d={1.2} h={0.7} tone="warm" />
        <Tower x={x + 2.5} y={y} w={1.5} d={3.4} h={3.2} tone="pale" cols={2} rows={3} />
      </>
    ),
  },
  deals: {
    top: 8.6,
    draw: (x, y) => (
      <>
        <Tower x={x + 0.3} y={y + 0.3} w={3.2} d={3.2} h={6.6} tone="pale" cols={4} rows={8} />
        <Tower x={x + 0.9} y={y + 0.9} z={6.6} w={2} d={2} h={1.5} tone="mid" cols={2} rows={2} />
      </>
    ),
  },
  projects: {
    top: 7.6,
    draw: (x, y) => (
      <>
        {[0, 1, 2].map((f) => (
          <g key={f}>
            <Box x={x} y={y + 0.6} z={f * 1.5} w={3.2} d={3} h={0.22} tone="mid" />
            {f < 2 &&
              [[0.1, 3.5], [1.6, 3.5], [3.1, 3.5], [3.1, 2], [3.1, 0.7]].map(([a, b], i) => (
                <g key={i}>{line(p(x + a, y + b, f * 1.5 + 0.22), p(x + a, y + b, f * 1.5 + 1.5), "#A9C4EC", 3)}</g>
              ))}
          </g>
        ))}
        {line(p(x + 0.6, y + 0.2, 0), p(x + 0.6, y + 0.2, 7), "#F2BE6B", 3.5)}
        {line(p(x - 0.8, y + 0.2, 6.4), p(x + 4, y + 0.2, 6.4), "#F2BE6B", 3)}
        {line(p(x + 0.6, y + 0.2, 7.2), p(x + 3.6, y + 0.2, 6.4), "#C98F3C", 1.4)}
        {line(p(x + 3, y + 0.2, 6.4), p(x + 3, y + 0.2, 4.6), "#FFE3B0", 1.2)}
      </>
    ),
  },
  stock: {
    top: 3.4,
    draw: (x, y) => (
      <>
        <Box x={x} y={y} w={3.8} d={1.7} h={2.6} tone="pale" />
        <Box x={x} y={y + 2.1} w={2.6} d={0.9} h={0.9} tone="mid" />
        <Box x={x + 0.2} y={y + 2.1} z={0.9} w={2.6} d={0.9} h={0.9} tone="warm" />
        <Box x={x + 0.6} y={y + 3.2} w={2.6} d={0.9} h={0.9} tone="deep" />
      </>
    ),
  },
  collections: {
    top: 7.2,
    draw: (x, y) => (
      <>
        <Tower x={x + 0.2} y={y + 0.2} w={3.4} d={3.4} h={5} tone="mid" cols={4} rows={6} />
        <Tower x={x + 0.8} y={y + 0.8} z={5} w={2.2} d={2.2} h={1.7} tone="pale" cols={2} rows={2} />
      </>
    ),
  },
  commissions: {
    top: 4.4,
    draw: (x, y) => (
      <>
        <Coins x={x + 1} y={y + 1} n={8} />
        <Coins x={x + 3} y={y + 1.1} n={5} />
        <Coins x={x + 1.9} y={y + 3} n={3} />
      </>
    ),
  },
  reports: {
    top: 5.6,
    draw: (x, y) => (
      <>
        <Box x={x} y={y} w={4} d={3.4} h={0.8} tone="deep" />
        {[1.3, 2.2, 3, 4.2].map((h, i) => (
          <Box key={i} x={x + 0.3 + i * 0.9} y={y + 1} z={0.8} w={0.65} d={1.5} h={h} tone={i === 3 ? "warm" : "pale"} />
        ))}
      </>
    ),
  },
  tax: {
    top: 5,
    draw: (x, y) => (
      <>
        <Box x={x - 0.1} y={y - 0.1} w={4} d={4} h={0.4} tone="pale" />
        <Box x={x + 0.5} y={y + 0.5} z={0.4} w={2.8} d={2.8} h={2.6} tone="deep" />
        {[0.2, 1.2, 2.2, 3.2].map((c) => (
          <g key={c}>
            <Box x={x + c} y={y + 3.2} z={0.4} w={0.38} d={0.38} h={2.6} tone="pale" />
          </g>
        ))}
        {[2.2, 1.2, 0.2].reverse().map((c) => (
          <Box key={c} x={x + 3.2} y={y + c} z={0.4} w={0.38} d={0.38} h={2.6} tone="pale" />
        ))}
        <Box x={x} y={y} z={3} w={3.8} d={3.8} h={0.5} tone="pale" />
        <Box x={x + 0.7} y={y + 0.7} z={3.5} w={2.4} d={2.4} h={0.6} tone="mid" />
      </>
    ),
  },
  einvoicing: {
    top: 7.6,
    draw: (x, y) => {
      const c = project(x + 1.8, y + 1.8, 7.2);
      return (
        <>
          <Box x={x} y={y + 0.2} w={3.6} d={3.4} h={0.9} tone="deep" />
          <Tower x={x + 0.9} y={y + 0.9} z={0.9} w={1.8} d={1.8} h={4.4} tone="mid" cols={2} rows={6} />
          {line(p(x + 1.8, y + 1.8, 5.3), p(x + 1.8, y + 1.8, 7.2))}
          <circle cx={c.x} cy={c.y} r="4" fill="#FFD58A" />
          {[13, 22].map((r) => (
            <ellipse key={r} cx={c.x} cy={c.y} rx={r} ry={r / 2} fill="none" stroke="#A9C4EC" strokeWidth="1.6" />
          ))}
        </>
      );
    },
  },
  aml: {
    top: 3.4,
    draw: (x, y) => (
      <>
        <Box x={x} y={y + 0.2} w={1.4} d={1.6} h={2.4} tone="pale" />
        <Box x={x} y={y + 2.4} w={0.6} d={0.6} h={2.6} tone="mid" />
        <Box x={x + 3.3} y={y + 2.4} w={0.6} d={0.6} h={2.6} tone="mid" />
        <Box x={x} y={y + 2.4} z={2.6} w={3.9} d={0.6} h={0.5} tone="pale" />
        {line(p(x + 0.6, y + 3.1, 1.1), p(x + 3.3, y + 3.1, 1.1), "#F2BE6B", 4)}
      </>
    ),
  },
  records: {
    top: 3.6,
    draw: (x, y) => (
      <>
        <Tower x={x} y={y} w={3.8} d={2.2} h={2.8} tone="pale" cols={5} rows={3} />
        <Box x={x + 0.4} y={y + 0.4} z={2.8} w={1.4} d={1.2} h={0.5} tone="leaf" />
        <Tree x={x + 0.8} y={y + 3.3} s={0.8} />
        <Tree x={x + 2.8} y={y + 3.4} s={0.9} />
      </>
    ),
  },
  payroll: {
    top: 5.8,
    draw: (x, y) => (
      <>
        <Tower x={x + 0.2} y={y + 0.2} w={3.2} d={3} h={4.8} tone="mid" cols={3} rows={5} />
        <Coins x={x + 1.7} y={y + 4} n={2} r={0.6} />
        <Box x={x + 0.8} y={y + 0.8} z={4.8} w={1.6} d={1.6} h={0.5} tone="pale" />
      </>
    ),
  },
  requests: {
    top: 2.8,
    draw: (x, y) => (
      <>
        <Box x={x} y={y} w={3.8} d={3.8} h={0.3} tone="leaf" />
        {[[0.4, 0.4], [3.2, 0.4], [0.4, 3.2], [3.2, 3.2]].map(([a, b], i) => (
          <g key={i}>{line(p(x + a, y + b, 0.3), p(x + a, y + b, 2), "#E9F0FA", 3)}</g>
        ))}
        <Box x={x + 0.1} y={y + 0.1} z={2} w={3.5} d={3.5} h={0.3} tone="pale" />
      </>
    ),
  },
  reading: {
    top: 4.4,
    draw: (x, y) => (
      <>
        <Box x={x} y={y + 0.4} w={3.8} d={3} h={0.6} tone="deep" />
        <polygon fill="#E9F0FA" points={`${p(x + 0.7, y + 1, 0.62)} ${p(x + 3.3, y + 1, 0.62)} ${p(x + 3.3, y + 2.9, 0.62)} ${p(x + 0.7, y + 2.9, 0.62)}`} />
        <Box x={x + 1.7} y={y + 0.5} z={0.6} w={0.5} d={0.3} h={2.8} tone="mid" />
        <polygon fill="#FFD58A" opacity="0.5" points={`${p(x + 1.95, y + 0.8, 3)} ${p(x + 1.95, y + 3.1, 3)} ${p(x + 1.95, y + 3.1, 0.6)} ${p(x + 1.95, y + 0.8, 0.6)}`} />
        <Box x={x + 1.7} y={y + 3.1} z={0.6} w={0.5} d={0.3} h={2.8} tone="mid" />
        <Box x={x + 1.7} y={y + 0.5} z={3.4} w={0.5} d={2.9} h={0.45} tone="pale" />
      </>
    ),
  },
  summaries: {
    top: 5,
    draw: (x, y) => (
      <>
        {[0, 1, 2, 3, 4].map((i) => (
          <Box key={i} x={x + i * 0.25} y={y + i * 0.25} z={i * 0.85} w={3.6 - i * 0.5} d={3.6 - i * 0.5} h={0.55} tone={i === 4 ? "warm" : i % 2 ? "mid" : "pale"} />
        ))}
      </>
    ),
  },
  routing: {
    top: 6.4,
    draw: (x, y) => {
      const hub = project(x + 1.8, y + 1.8, 5.4);
      return (
        <>
          <Tower x={x + 0.6} y={y + 0.6} w={2.5} d={2.5} h={3.6} tone="deep" cols={3} rows={4} />
          {line(p(x + 1.8, y + 1.8, 3.6), p(x + 1.8, y + 1.8, 5.4))}
          {[[-28, 14], [28, 14], [0, -16]].map(([dx, dy]) => (
            <g key={dx}>
              <path d={`M${hub.x},${hub.y}l${dx},${dy}`} stroke="#A9C4EC" strokeWidth="2" />
              <circle cx={hub.x + dx} cy={hub.y + dy} r="5" fill="#E9F0FA" />
            </g>
          ))}
          <circle cx={hub.x} cy={hub.y} r="7.5" fill="#FFD58A" />
        </>
      );
    },
  },
};

/** Back corner of the left, right and front plot inside a block. */
const PLOTS: [number, number][] = [
  [0.9, 5.4],
  [5.4, 0.9],
  [5.4, 5.4],
];
const origin = (at: [number, number]): [number, number] => [at[0] * PITCH, at[1] * PITCH];

export function buildingAnchor(at: [number, number], slot: number, id: string) {
  const [ox, oy] = origin(at);
  const [a, b] = PLOTS[slot];
  const x = ox + a + 1.9;
  const y = oy + b + 1.9;
  // The front building's label hangs below it, so it never covers the two behind.
  const label = slot === 2 ? project(x + 2.4, y + 2.4) : project(x, y, ART[id].top);
  return { label, middle: project(x, y, ART[id].top / 2) };
}
export function blockAnchor(at: [number, number]) {
  const [ox, oy] = origin(at);
  return { middle: project(ox + 5, oy + 5, 1.5), label: project(ox + 5, oy + 5, 0) };
}

export function Building({ at, slot, id }: { at: [number, number]; slot: number; id: string }) {
  const [ox, oy] = origin(at);
  const [a, b] = PLOTS[slot];
  const x = ox + a;
  const y = oy + b;
  return (
    <>
      <polygon
        className="tm-plot"
        points={`${p(x - 0.4, y - 0.4)} ${p(x + 4.2, y - 0.4)} ${p(x + 4.2, y + 4.2)} ${p(x - 0.4, y + 4.2)}`}
      />
      {ART[id].draw(x, y)}
    </>
  );
}

export function Plate({ at, tone = "ink" }: { at: [number, number]; tone?: ToneName }) {
  const [ox, oy] = origin(at);
  return <Box x={ox} y={oy} z={-0.5} w={BLOCK} d={BLOCK} h={0.5} tone={tone} />;
}

export function Garden({ at }: { at: [number, number] }) {
  const [ox, oy] = origin(at);
  const trees = [[1.5, 1.6], [4.6, 1.4], [8, 1.8], [2, 4.6], [8.4, 5], [1.6, 8], [5.2, 8.3], [8.2, 8.4]];
  return (
    <>
      <Box x={ox} y={oy} z={-0.5} w={BLOCK} d={BLOCK} h={0.5} tone="ink" />
      <polygon fill="#24594C" opacity="0.55" points={`${p(ox + 0.6, oy + 0.6)} ${p(ox + 9.4, oy + 0.6)} ${p(ox + 9.4, oy + 9.4)} ${p(ox + 0.6, oy + 9.4)}`} />
      <polygon fill="#2F6FB5" opacity="0.6" points={`${p(ox + 3.2, oy + 3.2)} ${p(ox + 6.8, oy + 3.2)} ${p(ox + 6.8, oy + 6.8)} ${p(ox + 3.2, oy + 6.8)}`} />
      {trees.map(([a, b]) => (
        <Tree key={`${a}-${b}`} x={ox + a} y={oy + b} />
      ))}
    </>
  );
}

/** The shared database in the middle of the plan. */
export function Core() {
  const [ox, oy] = origin([1, 1]);
  return (
    <>
      <Box x={ox + 0.6} y={oy + 0.6} z={-0.5} w={8.8} d={8.8} h={0.9} tone="deep" />
      {[0, 1, 2, 3].map((i) => (
        <g key={i}>
          <Box x={ox + 2.2} y={oy + 2.2} z={0.4 + i * 1.5} w={5.6} d={5.6} h={1.1} tone={i === 3 ? "pale" : "mid"} />
          <path
            d={`M${p(ox + 2.6, oy + 7.8, 0.95 + i * 1.5)}L${p(ox + 7.4, oy + 7.8, 0.95 + i * 1.5)}M${p(ox + 7.8, oy + 7.4, 0.95 + i * 1.5)}L${p(ox + 7.8, oy + 2.6, 0.95 + i * 1.5)}`}
            stroke="#FFD58A"
            strokeWidth="3"
            strokeDasharray="5 6"
          />
        </g>
      ))}
    </>
  );
}
export const coreLabel = project(PITCH + 9.4, PITCH + 9.4);

/** Ground line from a block to the database, along the streets. */
export function routePath(at: [number, number]) {
  const c = PITCH + 5;
  const [x, y] = [at[0] * PITCH + 5, at[1] * PITCH + 5];
  const corner = x !== c && y !== c;
  return corner ? `M${p(x, y)}L${p(c, y)}L${p(c, c)}` : `M${p(x, y)}L${p(c, c)}`;
}
