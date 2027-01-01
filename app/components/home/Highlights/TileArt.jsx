// Line drawings for the tiles, used until a photo is available
import s from "./Highlights.module.css";

const at = (r, a) => `${(r * Math.cos(a)).toFixed(2)} ${(r * Math.sin(a)).toFixed(2)}`;

// Gear outline around 0,0
function gear(teeth, root, tip) {
  const step = (Math.PI * 2) / teeth;
  const points = [];
  for (let i = 0; i < teeth; i++) {
    const a = i * step;
    points.push(at(root, a - step * 0.3), at(tip, a - step * 0.16), at(tip, a + step * 0.16), at(root, a + step * 0.3));
  }
  return `M${points.join("L")}Z`;
}

const Gear = ({ x, y, teeth, size, className, start = 0 }) => (
  <g transform={`translate(${x} ${y}) rotate(${start})`}>
    <g className={className}>
      <path d={gear(teeth, size - 11, size + 11)} />
      <circle r={size * 0.72} />
      <circle r={size * 0.24} />
      {[0, 60, 120, 180, 240, 300].map((a) => <circle key={a} r={size * 0.13} cx={size * 0.48} transform={`rotate(${a})`} />)}
    </g>
  </g>
);

// Two meshing gears: 24 teeth drive 12, so the small one turns twice as fast
export const GearTrain = ({ className }) => (
  <svg className={className} viewBox="0 0 600 400" preserveAspectRatio="xMaxYMid slice" aria-hidden="true">
    <g className={s.axes}><path d="M0 240H600M450 0V400M260 0V400M0 130H600" /></g>
    <Gear x={450} y={240} teeth={24} size={146} className={s.turn} />
    <Gear x={260} y={130.5} teeth={12} size={73} start={15} className={s.turnBack} />
  </svg>
);

export const ClockFace = ({ className }) => (
  <svg className={className} viewBox="-110 -110 220 220" aria-hidden="true">
    <circle r="104" /><circle r="96" />
    {Array.from({ length: 60 }, (_, i) => (
      <path key={i} d={i % 5 ? "M0 -91V-87" : "M0 -91V-78"} strokeWidth={i % 5 ? 1 : 3.5} transform={`rotate(${i * 6})`} />
    ))}
    <path d="M0 12V-48" strokeWidth="5" transform="rotate(-56)" />
    <path d="M0 16V-74" strokeWidth="3.5" transform="rotate(50)" className={s.accent} />
    <circle r="5" className={s.dot} />
  </svg>
);

// Industry and academia, and the ground they share
export const Overlap = ({ className }) => (
  <svg className={className} viewBox="-130 -84 260 168" aria-hidden="true">
    <path d="M0 -64.5A80 80 0 0 1 0 64.5A80 80 0 0 1 0 -64.5Z" className={s.dot} />
    <circle cx="-47" r="80" /><circle cx="47" r="80" />
  </svg>
);
