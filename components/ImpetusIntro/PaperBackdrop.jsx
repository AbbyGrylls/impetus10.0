import s from "./PaperBackdrop.module.css";

// Seeded random, so server and browser draw the same marks.
function seeded(seed) {
  return () => (seed = (seed * 16807) % 2147483647) / 2147483647;
}
const rnd = seeded(2027);
const pct = () => `${(rnd() * 100).toFixed(2)}%`;

// Ink specks: many tiny ones and a few larger blots. Change 420 for more or fewer.
const specks = Array.from({ length: 420 }, (_, i) => ({
  cx: pct(),
  cy: pct(),
  r: (i % 45 === 0 ? 1.8 + rnd() * 1.8 : 0.3 + rnd() * rnd() * 1.1).toFixed(2),
  o: (0.2 + rnd() * 0.6).toFixed(2),
}));

// Short paper fibres
const fibres = Array.from({ length: 70 }, () => ({
  x: pct(),
  y: pct(),
  dx: (rnd() * 14 - 7).toFixed(1),
  dy: (rnd() * 8 - 4).toFixed(1),
}));

export default function PaperBackdrop() {
  return (
    <div className={s.backdrop} aria-hidden="true">
      <div className={s.grain} />
      <svg className={s.marks}>
        {specks.map((k, i) => (
          <circle key={i} cx={k.cx} cy={k.cy} r={k.r} opacity={k.o} />
        ))}
        {fibres.map((f, i) => (
          <svg key={i} x={f.x} y={f.y} overflow="visible">
            <line x1="0" y1="0" x2={f.dx} y2={f.dy} />
          </svg>
        ))}
      </svg>
    </div>
  );
}
