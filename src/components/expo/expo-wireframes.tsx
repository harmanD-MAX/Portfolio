/* Isometric line drawings that stand beside the expo "road", with measurement
   annotations. Each object is built from boxes projected isometrically. */

const COS = Math.cos(Math.PI / 6);
const SIN = Math.sin(Math.PI / 6);
const iso = (x: number, y: number, z: number): [number, number] => [(x - y) * COS, (x + y) * SIN - z];
const P = ([x, y]: [number, number]) => `${x.toFixed(1)},${y.toFixed(1)}`;

function box(x: number, y: number, z: number, w: number, d: number, h: number) {
  const p = (a: number, b: number, c: number) => iso(x + a, y + b, z + c);
  const pts = [p(0, 0, 0), p(w, 0, 0), p(w, d, 0), p(0, d, 0), p(0, 0, h), p(w, 0, h), p(w, d, h), p(0, d, h)];
  const e = [
    [0, 1], [1, 2], [2, 3], [3, 0],
    [4, 5], [5, 6], [6, 7], [7, 4],
    [0, 4], [1, 5], [2, 6], [3, 7],
  ];
  return e.map(([a, b]) => `M${P(pts[a])}L${P(pts[b])}`).join("");
}
const line = (a: [number, number, number], b: [number, number, number]) => `M${P(iso(...a))}L${P(iso(...b))}`;

function ellipse(cx: number, cy: number, rx: number, ry: number, rot = 0) {
  let d = "";
  for (let i = 0; i <= 36; i++) {
    const t = (i / 36) * Math.PI * 2;
    const x = Math.cos(t) * rx;
    const y = Math.sin(t) * ry;
    const xr = cx + x * Math.cos(rot) - y * Math.sin(rot);
    const yr = cy + x * Math.sin(rot) + y * Math.cos(rot);
    d += `${i ? "L" : "M"}${xr.toFixed(1)},${yr.toFixed(1)}`;
  }
  return d;
}

type Prop = { d: string; dim: { from: [number, number]; to: [number, number]; label: string } };

function cabinet(): Prop {
  let d = box(0, 0, 0, 50, 44, 130);
  for (const z of [32, 64, 96]) d += line([0, 0, z], [50, 0, z]);
  for (const z of [16, 48, 80, 112]) d += line([20, 0, z], [30, 0, z]);
  d += box(70, -10, 0, 40, 34, 26) + box(70, -10, 26, 40, 34, 24);
  return { d, dim: { from: iso(-14, 0, 0), to: iso(-14, 0, 130), label: "1.6 m" } };
}

function globe(): Prop {
  const [cx, cy] = iso(30, 30, 120);
  let d = ellipse(cx, cy, 46, 46);
  d += ellipse(cx, cy, 46, 14, -0.35) + ellipse(cx, cy, 18, 46, 0.35) + ellipse(cx, cy, 36, 46, 0.35);
  d += `M${cx.toFixed(1)},${(cy + 46).toFixed(1)}L${P(iso(30, 30, 20))}`;
  d += box(5, 5, 0, 50, 50, 8) + box(24, 24, 8, 12, 12, 12);
  return { d, dim: { from: iso(70, 30, 0), to: iso(70, 30, 166), label: "1.2 m" } };
}

function crates(): Prop {
  const d = box(0, 0, 0, 46, 46, 34) + box(4, 4, 34, 38, 38, 30) + box(56, -6, 0, 40, 40, 40) + line([0, 23, 34], [46, 23, 34]);
  return { d, dim: { from: iso(-12, 0, 0), to: iso(-12, 0, 64), label: "0.9 m" } };
}

function rack(): Prop {
  let d = box(0, 0, 0, 56, 40, 150);
  for (let i = 0; i < 9; i++) d += box(4, -2, 8 + i * 15, 48, 4, 11);
  return { d, dim: { from: iso(70, 0, 0), to: iso(70, 0, 150), label: "2.0 m" } };
}

function terminal(): Prop {
  let d = box(0, 0, 0, 40, 40, 70) + box(-6, -6, 70, 52, 52, 6);
  const a = iso(4, 4, 76);
  const b = iso(36, 4, 76);
  const c = iso(36, 30, 120);
  const e = iso(4, 30, 120);
  d += `M${P(a)}L${P(b)}L${P(c)}L${P(e)}Z`;
  d += box(56, 10, 0, 30, 30, 18);
  return { d, dim: { from: iso(-16, 0, 0), to: iso(-16, 0, 120), label: "1.5 m" } };
}

export const XP_PROPS: Prop[] = [cabinet(), globe(), crates(), rack(), terminal()];

export function XpProp({ prop }: { prop: Prop }) {
  const { from, to, label } = prop.dim;
  const mx = (from[0] + to[0]) / 2;
  const my = (from[1] + to[1]) / 2;
  return (
    <svg viewBox="-150 -240 300 300" className="xp-wire" aria-hidden>
      <path d={prop.d} vectorEffect="non-scaling-stroke" />
      <path
        d={`M${P(from)}L${P(to)}M${(from[0] - 5).toFixed(1)},${from[1].toFixed(1)}h10M${(to[0] - 5).toFixed(1)},${to[1].toFixed(
          1,
        )}h10`}
        className="xp-wire-dim"
        vectorEffect="non-scaling-stroke"
      />
      <text x={mx + 8} y={my} className="xp-wire-label">
        {label}
      </text>
    </svg>
  );
}
