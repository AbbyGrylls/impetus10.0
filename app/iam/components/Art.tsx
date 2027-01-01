// Line drawings for the facts bar, in the style of the home page ones
import s from "./Art.module.css";

type Props = { className?: string };
// A dial with the nine hours of the meet marked on it, from 9 round to 6
export const Dial = ({ className = "" }: Props) => (
  <svg className={`${s.art} ${className}`} viewBox="-112 -112 224 224" aria-hidden="true">
    <circle r="108" />
    {Array.from({ length: 60 }, (_, i) => (
      <path key={i} d={i % 5 ? "M0 -102V-98" : "M0 -102V-90"} strokeWidth={i % 5 ? 1 : 3} transform={`rotate(${i * 6})`} />
    ))}
    <path className={s.sweep} d="M-74 0A74 74 0 1 1 0 74" />
    <path d="M-56 0H0V56" strokeWidth="3" />
    <circle r="5" className={s.dot} />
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
