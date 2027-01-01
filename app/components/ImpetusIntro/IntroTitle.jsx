import { X_SHAPE } from "./xShape";
import s from "./ImpetusIntro.module.css";

export default function IntroTitle({ fontClass, metaClass, children }) {
  return (
    <div data-front className={s.front}>
      <div data-band className={s.band} />
      <div className={`${s.lockup} ${metaClass}`}>
        <div data-patch className={s.patch} />
        <p data-after className={`${s.after} ${s.meta} ${s.sponsor}`}><small>Title sponsor</small>To be announced</p>
        <h1 data-title className={`${s.title} ${fontClass}`} aria-label="IMPETUS X">
          <span data-word>IMPETUS</span>
          <span data-num className={s.slot} aria-hidden="true">10.0</span>
        <span className={s.xWrap} aria-hidden="true">
          <svg className={s.x} viewBox="203 555 332 220">
              <mask id="x-slashes" maskUnits="userSpaceOnUse" x="0" y="350" width="760" height="620">
                <path data-slash className={s.slash} pathLength="1" strokeWidth="140" d="M30 950L715 378" />
                <path data-slash className={s.slash} pathLength="1" strokeWidth="270" d="M150 500L590 830" />
              </mask>
            <path mask="url(#x-slashes)" d={X_SHAPE} />
          </svg>
        </span>
      </h1>
        {/* The tail of the X divides the countdown from the dates */}
        <div data-after className={`${s.after} ${s.foot}`}>
          <div className={s.clock}>{children}</div>
          <p className={`${s.meta} ${s.dates}`}><small>Feb 2027</small>13 · 14 · 15</p>
        </div>
      </div>
    </div>
  );
}
