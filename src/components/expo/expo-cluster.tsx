/* A small "constellation" that floats beside each section title: a hub tagged
   with the section name, connected nodes and a few tiny UI thumbnails.
   Positions come from a seeded random generator so they are stable. */

function rng(seed: number) {
  let s = seed;
  return () => {
    s = (s * 1664525 + 1013904223) % 4294967296;
    return s / 4294967296;
  };
}

export function XpCluster({ label, seed }: { label: string; seed: number }) {
  const r = rng(seed);
  const hub = { x: 210, y: 150 };
  const nodes = Array.from({ length: 14 }, (_, i) => {
    const a = (i / 14) * Math.PI * 2 + r() * 0.5;
    const d = 40 + r() * 120;
    return { x: hub.x + Math.cos(a) * d * 1.25, y: hub.y + Math.sin(a) * d * 0.8, far: r() > 0.55 };
  });
  const thumbs = nodes.filter((_, i) => i % 5 === 2).slice(0, 3);

  return (
    <svg className="xp-cluster" viewBox="0 0 420 300" aria-hidden>
      {nodes.map((n, i) => (
        <line key={`l${i}`} x1={hub.x} y1={hub.y} x2={n.x} y2={n.y} className={n.far ? "xp-cl-edge far" : "xp-cl-edge"} />
      ))}
      {nodes.slice(0, 5).map((n, i) => {
        const m = nodes[(i * 5 + 3) % nodes.length];
        return <line key={`x${i}`} x1={n.x} y1={n.y} x2={m.x} y2={m.y} className="xp-cl-edge far" />;
      })}
      {nodes.map((n, i) => (
        <circle key={`n${i}`} cx={n.x} cy={n.y} r={n.far ? 2.2 : 3.2} className="xp-cl-node" style={{ animationDelay: `${-i * 0.29}s` }} />
      ))}
      {thumbs.map((t, i) => (
        <g key={`t${i}`} className="xp-cl-thumb">
          <rect x={t.x - 12} y={t.y - 16} width={24} height={32} rx={2} />
          <rect x={t.x - 8} y={t.y - 11} width={16} height={6} className="xp-cl-ink" />
          <rect x={t.x - 8} y={t.y - 2} width={11} height={3} className="xp-cl-ink" />
          <rect x={t.x - 8} y={t.y + 4} width={14} height={3} className="xp-cl-ink" />
        </g>
      ))}
      <rect x={hub.x - 8} y={hub.y - 8} width={16} height={16} fill="#fff" />
      <g transform={`translate(${hub.x - 14 - label.length * 8.6}, ${hub.y - 13})`}>
        <rect width={label.length * 8.6 + 8} height={26} className="xp-cl-tag" />
        <text x={4} y={18} className="xp-cl-tag-text">
          {label}
        </text>
      </g>
    </svg>
  );
}
