// Line drawings for the IAM tiles, in the style of the home page ones
import s from "./Art.module.css";

type Props = { className?: string };
const at = (r: number, deg: number) => {
  const a = (deg * Math.PI) / 180;
  return `${(r * Math.cos(a)).toFixed(2)} ${(r * Math.sin(a)).toFixed(2)}`;
};

// A dial with the nine hours of the meet marked on it, from 9 round to 6
export const Dial = ({ className = "" }: Props) => (
  <svg className={`${s.art} ${className}`} viewBox="-112 -112 224 224" aria-hidden="true">
    <circle r="108" />
    {Array.from({ length: 60 }, (_, i) => (
      <path key={i} d={i % 5 ? "M0 -102V-98" : "M0 -102V-90"} strokeWidth={i % 5 ? 1 : 3} transform={`rotate(${i * 6})`} />
    ))}
    <path className={s.sweep} d="M-74 0A74 74 0 1 1 0 74" pathLength="1" />
    <path d="M-56 0H0V56" strokeWidth="3" />
    <circle r="5" className={s.dot} />
  </svg>
);

// A live microphone
export const Mic = ({ className = "" }: Props) => (
  <svg className={`${s.art} ${className}`} viewBox="-100 0 200 176" aria-hidden="true">
    <rect x="-25" y="2" width="50" height="92" rx="25" />
    <path d="M-25 28H25M-25 42H25M-25 56H25" />
    <path d="M-42 58V70A42 42 0 0 0 42 70V58M0 112V172M-32 172H32" />
    <path className={s.curve} d="M60 72A62 62 0 0 0 60 20M-60 72A62 62 0 0 1 -60 20M78 86A92 92 0 0 0 78 6M-78 86A92 92 0 0 1 -78 6" />
  </svg>
);

// The hall, its door open
export const Hall = ({ className = "" }: Props) => (
  <svg className={`${s.art} ${className}`} viewBox="0 0 220 150" aria-hidden="true">
    <path d="M14 52L110 6L206 52ZM22 52V64H198V52M10 138H210M2 148H218" />
    <path d="M34 64V138M48 64V138M66 64V138M80 64V138M140 64V138M154 64V138M172 64V138M186 64V138" />
    <path d="M95 138V92A15 15 0 0 1 125 92V138Z" className={s.dot} />
    <circle cx="110" cy="36" r="7" />
  </svg>
);

// An auditorium seen from above, with one seat taken
export const Seats = ({ className = "" }: Props) => (
  <svg className={`${s.art} ${className}`} viewBox="-112 -6 224 118" aria-hidden="true">
    <path d="M-26 0H26" strokeWidth="3" />
    {[42, 60, 78, 96].map((r, row) => Array.from({ length: 7 + row * 3 }, (_, i) => {
      const [x, y] = at(r, 14 + (152 / (6 + row * 3)) * i).split(" ");
      return <circle key={`${r}-${i}`} cx={x} cy={y} r="5" className={row === 2 && i === 4 ? s.dot : undefined} />;
    }))}
  </svg>
);

// A bust on its centre lines: the speaker we have yet to draw
export const Bust = ({ className = "" }: Props) => (
  <svg className={`${s.art} ${className}`} viewBox="0 0 200 200" preserveAspectRatio="xMidYMax meet" aria-hidden="true">
    <path className={s.axis} d="M100 0V200M20 72H180" />
    <ellipse cx="100" cy="72" rx="33" ry="41" />
    <path d="M84 108V128C84 138 36 138 24 200H176C164 138 116 138 116 128V108M84 130L100 152L116 130M100 152V200" />
  </svg>
);
