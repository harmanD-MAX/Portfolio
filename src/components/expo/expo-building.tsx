/* An isometric line-art "building" of my stack: five floors from clients down
   to infrastructure, with packets travelling through a central shaft and
   blinking server lights. Pure SVG + CSS animation. */

const COS = Math.cos(Math.PI / 6);
const SIN = Math.sin(Math.PI / 6);
const OX = 250;
const OY = 300;
const iso = (x: number, y: number, z: number): [number, number] => [
  OX + (x - y) * COS,
  OY + (x + y) * SIN - z,
];
const pt = ([x, y]: [number, number]) => `${x.toFixed(1)},${y.toFixed(1)}`;

function box(x: number, y: number, z: number, w: number, d: number, h: number) {
  const p = (a: number, b: number, c: number) => iso(x + a, y + b, z + c);
  // visible faces only: top, left (front-left), right (front-right)
  const top = [p(0, 0, h), p(w, 0, h), p(w, d, h), p(0, d, h)];
  const left = [p(0, d, 0), p(w, d, 0), p(w, d, h), p(0, d, h)];
  const right = [p(w, 0, 0), p(w, d, 0), p(w, d, h), p(w, 0, h)];
  const poly = (ps: [number, number][]) => `M${ps.map(pt).join("L")}Z`;
  return { top: poly(top), left: poly(left), right: poly(right) };
}

const FLOORS = [
  { name: "Clients", detail: "Android · Web" },
  { name: "APIs", detail: "REST · OAuth" },
  { name: "Services", detail: "Go · Java · C++" },
  { name: "Data", detail: "PostgreSQL · Redis" },
  { name: "Infra", detail: "Kubernetes · Docker" },
];

const W = 170;
const D = 130;
const H = 26;
const GAP = 30;

export function XpBuilding() {
  // Floors are drawn bottom-up so upper floors paint over lower ones.
  const floors = [...FLOORS]
    .reverse()
    .map((f, i) => ({ ...f, z: i * (H + GAP), i }));
  const shaftTop = iso(W / 2, D / 2, floors.length * (H + GAP));
  const shaftBottom = iso(W / 2, D / 2, 0);

  return (
    <figure
      className="xp-building"
      aria-label="My stack, from clients down to infrastructure"
    >
      <svg viewBox="0 0 610 440" role="img">
        {/* ground grid */}
        <g className="xp-b-ground">
          {[-40, 0, 40, 80, 120, 160, 200].map((g) => (
            <path
              key={`gx${g}`}
              d={`M${pt(iso(-40, g, 0))}L${pt(iso(W + 40, g, 0))}`}
            />
          ))}
          {[-40, 0, 40, 80, 120, 160, 200, 240].map((g) => (
            <path
              key={`gy${g}`}
              d={`M${pt(iso(g - 30, -40, 0))}L${pt(iso(g - 30, D + 40, 0))}`}
            />
          ))}
        </g>

        {floors.map((f) => {
          const slab = box(0, 0, f.z, W, D, H);
          const racks = [0, 1, 2].map((r) =>
            box(18 + r * 46, 30, f.z + H, 30, 22, 16),
          );
          const labelAt = iso(W, 0, f.z + H / 2);
          return (
            <g
              key={f.name}
              className="xp-b-floor"
              style={{ animationDelay: `${(floors.length - f.i) * 0.12}s` }}
            >
              <path d={slab.left} className="xp-b-face-l" />
              <path d={slab.right} className="xp-b-face-r" />
              <path d={slab.top} className="xp-b-face-t" />
              {f.i < floors.length - 1 &&
                racks.map((r, ri) => (
                  <g key={ri}>
                    <path d={r.left} className="xp-b-rack" />
                    <path d={r.right} className="xp-b-rack" />
                    <path d={r.top} className="xp-b-rack" />
                    <circle
                      cx={iso(18 + ri * 46 + 15, 52, f.z + H + 9)[0]}
                      cy={iso(18 + ri * 46 + 15, 52, f.z + H + 9)[1]}
                      r={1.8}
                      className="xp-b-led"
                      style={{ animationDelay: `${(f.i * 3 + ri) * 0.37}s` }}
                    />
                  </g>
                ))}
              {/* label with leader line */}
              <path
                d={`M${pt(labelAt)}L${labelAt[0] + 34},${labelAt[1] - 10}H${labelAt[0] + 52}`}
                className="xp-b-leader"
              />
              <text
                x={labelAt[0] + 56}
                y={labelAt[1] - 12}
                className="xp-b-name"
              >
                {f.name}
              </text>
              <text
                x={labelAt[0] + 56}
                y={labelAt[1] + 2}
                className="xp-b-detail"
              >
                {f.detail}
              </text>
            </g>
          );
        })}

        {/* shaft with packets travelling upward */}
        <path
          d={`M${pt(shaftBottom)}L${pt(shaftTop)}`}
          className="xp-b-shaft"
        />
        <path
          d={`M${pt(shaftBottom)}L${pt(shaftTop)}`}
          className="xp-b-packets"
        />
        <path
          d={`M${pt(shaftBottom)}L${pt(shaftTop)}`}
          className="xp-b-packets xp-b-packets-2"
        />

        {/* dimension line */}
        <g className="xp-b-dim">
          <path
            d={`M${pt(iso(-26, D, 0))}L${pt(iso(-26, D, floors.length * (H + GAP) - GAP))}M${
              iso(-26, D, 0)[0] - 5
            },${iso(-26, D, 0)[1]}h10M${iso(-26, D, floors.length * (H + GAP) - GAP)[0] - 5},${
              iso(-26, D, floors.length * (H + GAP) - GAP)[1]
            }h10`}
          />
          <text x={iso(-26, D, 120)[0] - 72} y={iso(-26, D, 120)[1]}>
            5 layers
          </text>
        </g>
      </svg>
    </figure>
  );
}
