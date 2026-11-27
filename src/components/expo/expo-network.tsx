"use client";

import { useXp } from "./expo-shell";

/* Hero network: section hubs connected to the technologies used in them.
   Positions are fixed (in a 600×440 viewBox) so the drawing is stable. */

const HUBS = [
  { id: "about", label: "About", x: 120, y: 90 },
  { id: "experience", label: "Experience", x: 330, y: 60 },
  { id: "skills", label: "Skills", x: 500, y: 150 },
  { id: "projects", label: "Projects", x: 430, y: 330 },
  { id: "writing", label: "Writing", x: 200, y: 360 },
  { id: "contact", label: "Contact", x: 70, y: 240 },
];

const TECH: { label: string; hub: string; dx: number; dy: number }[] = [
  { label: "Go", hub: "experience", dx: -60, dy: 50 },
  { label: "Kubernetes", hub: "experience", dx: 70, dy: 45 },
  { label: "Java", hub: "skills", dx: 40, dy: -70 },
  { label: "C++20", hub: "skills", dx: 50, dy: 60 },
  { label: "Python", hub: "skills", dx: -70, dy: 50 },
  { label: "Android", hub: "projects", dx: 90, dy: -40 },
  { label: "LLMs", hub: "projects", dx: -90, dy: 30 },
  { label: "Redis", hub: "projects", dx: 20, dy: 70 },
  { label: "PostgreSQL", hub: "writing", dx: -80, dy: 40 },
  { label: "eBPF", hub: "writing", dx: 70, dy: 50 },
  { label: "Spring", hub: "about", dx: 70, dy: 60 },
];

const RING = HUBS.map((h, i) => [h, HUBS[(i + 1) % HUBS.length]] as const);
const CROSS = [
  [HUBS[0], HUBS[3]],
  [HUBS[1], HUBS[4]],
  [HUBS[2], HUBS[5]],
] as const;

export function XpNetwork() {
  const { scrollToSection } = useXp();
  const hubById = Object.fromEntries(HUBS.map((h) => [h.id, h]));

  return (
    <div className="xp-net" data-xp-net>
      <svg viewBox="0 0 600 440" role="img" aria-label="Map of the sections of this portfolio and the technologies in them">
        {[...RING, ...CROSS].map(([a, b], i) => (
          <g key={`e${i}`}>
            <line className="xp-net-edge" x1={a.x} y1={a.y} x2={b.x} y2={b.y} />
            {i % 2 === 0 && (
              <line
                className="xp-net-flow"
                x1={a.x}
                y1={a.y}
                x2={b.x}
                y2={b.y}
                style={{ animationDelay: `${-i * 0.7}s` }}
              />
            )}
          </g>
        ))}
        {TECH.map((t, i) => {
          const h = hubById[t.hub];
          const x = h.x + t.dx;
          const y = h.y + t.dy;
          return (
            <g key={t.label}>
              <line className="xp-net-edge" x1={h.x} y1={h.y} x2={x} y2={y} />
              <rect
                className="xp-net-node"
                x={x - 3}
                y={y - 3}
                width={6}
                height={6}
                style={{ animationDelay: `${-i * 0.37}s` }}
              />
              <text x={x + 7} y={y + 4} fill="rgba(255,255,255,.55)" fontSize="10" fontFamily="var(--xp-font-mono)">
                {t.label}
              </text>
            </g>
          );
        })}
        {HUBS.map((h) => (
          <g
            key={h.id}
            className="xp-net-hub"
            role="link"
            tabIndex={0}
            aria-label={`Go to ${h.label}`}
            onClick={() => scrollToSection(h.id)}
            onKeyDown={(e) => {
              if (e.key === "Enter" || e.key === " ") {
                e.preventDefault();
                scrollToSection(h.id);
              }
            }}
          >
            <rect x={h.x - 5} y={h.y - 5} width={10} height={10} />
            <text x={h.x + 12} y={h.y + 4} fill="#fff" fontSize="13" fontFamily="var(--xp-font-mono)">
              {h.label}
            </text>
          </g>
        ))}
      </svg>
    </div>
  );
}
