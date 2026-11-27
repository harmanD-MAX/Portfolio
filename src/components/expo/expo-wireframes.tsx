import type { Ref } from "react";

/* Isometric line drawings for the expo backdrop. Each object is built from
   boxes projected with a simple isometric transform. */

const COS = Math.cos(Math.PI / 6);
const SIN = Math.sin(Math.PI / 6);
const iso = (x: number, y: number, z: number): [number, number] => [(x - y) * COS, (x + y) * SIN - z];

function box(x: number, y: number, z: number, w: number, d: number, h: number) {
  const p = (a: number, b: number, c: number) => iso(x + a, y + b, z + c);
  const pts = [p(0, 0, 0), p(w, 0, 0), p(w, d, 0), p(0, d, 0), p(0, 0, h), p(w, 0, h), p(w, d, h), p(0, d, h)];
  const e = [
    [0, 1], [1, 2], [2, 3], [3, 0],
    [4, 5], [5, 6], [6, 7], [7, 4],
    [0, 4], [1, 5], [2, 6], [3, 7],
  ];
  return e.map(([a, b]) => `M${pts[a][0].toFixed(1)},${pts[a][1].toFixed(1)}L${pts[b][0].toFixed(1)},${pts[b][1].toFixed(1)}`).join("");
}

/** Server rack: a frame with stacked 1U units. */
function rack() {
  let d = box(0, 0, 0, 60, 40, 150);
  for (let i = 0; i < 9; i++) d += box(4, -2, 8 + i * 15, 52, 4, 11);
  return d;
}

/** GPU card: a board with two fans and a bracket. */
function gpu() {
  let d = box(0, 0, 0, 120, 50, 10);
  d += box(0, -6, 0, 6, 6, 40);
  for (const cx of [35, 85]) {
    const n = 18;
    let ring = "";
    for (let i = 0; i <= n; i++) {
      const t = (i / n) * Math.PI * 2;
      const [x, y] = iso(cx + Math.cos(t) * 18, 25 + Math.sin(t) * 18, 10);
      ring += `${i ? "L" : "M"}${x.toFixed(1)},${y.toFixed(1)}`;
    }
    d += ring;
  }
  return d;
}

/** Android phone: thin slab with a screen inset. */
function phone() {
  return box(0, 0, 0, 44, 6, 90) + box(4, -1, 8, 36, 1, 74);
}

/** Cluster: a 3×3 grid of nodes. */
function cluster() {
  let d = "";
  for (let i = 0; i < 3; i++) for (let j = 0; j < 3; j++) d += box(i * 34, j * 34, 0, 24, 24, 18 + ((i + j) % 3) * 12);
  return d;
}

const OBJECTS = [
  { d: rack(), left: "7%", top: "12%", w: 150 },
  { d: gpu(), left: "80%", top: "38%", w: 190 },
  { d: phone(), left: "86%", top: "70%", w: 90 },
  { d: cluster(), left: "5%", top: "78%", w: 170 },
];

export function XpWireframes({ ref }: { ref?: Ref<HTMLDivElement> }) {
  return (
    <div ref={ref} style={{ position: "absolute", inset: 0 }}>
      {OBJECTS.map((o, i) => (
        <svg
          key={i}
          className="xp-wire"
          viewBox="-140 -170 280 260"
          style={{
            left: o.left,
            top: o.top,
            width: o.w,
            transform: `translateY(calc(var(--xp-drift, 0px) * ${i % 2 ? -1 : 1})) rotate(calc(var(--xp-spin, 0deg) * ${
              i % 2 ? 0.04 : -0.04
            }))`,
          }}
        >
          <path d={o.d} vectorEffect="non-scaling-stroke" />
        </svg>
      ))}
    </div>
  );
}
