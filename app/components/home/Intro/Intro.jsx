"use client";

import { useRef } from "react";
import { anton, gothic } from "../../shared/fonts";
import { X_SHAPE } from "../../shared/xShape";
import Countdown from "./Countdown";
import EditionPaper from "./EditionPaper";
import Newspaper from "./Newspaper";
import { editions } from "./newspaperText";
import { LOGO } from "./timing";
import useIntroTimeline from "./useIntroTimeline";
import s from "./Intro.module.css";

// The opening screen. Layers from back to front; useIntroTimeline moves them
// through their data- attributes, and timing.js holds the speeds.
export default function Intro() {
  const root = useRef(null);
  useIntroTimeline(root);

  return (
    <section ref={root} className={s.hero}>
      {/* Everything inside this div jitters */}
      <div className={s.screen}>
        {/* 1. Dark desk: shows the logo while loading, then the papers land on it */}
        <div data-desk className={s.desk}>
          <img src={LOGO} alt="Impetus" width="600" height="600" />
          <div data-bar className={s.bar}><span /></div>
        </div>

        {/* 2. Editions 1 to 9 */}
        <div data-pile className={s.pile} aria-hidden="true">
          {editions.map((e) => <EditionPaper key={e.number} edition={e} />)}
        </div>

        {/* 3. The tenth paper, which becomes the background */}
        <div data-tenth className={s.tenth}><Newspaper veil={0.4} /></div>

        {/* 4. The title card */}
        <TitleCard />
      </div>
    </section>
  );
}

function TitleCard() {
  return (
    <div data-front className={s.front}>
      <div data-band className={s.band} />
      <div className={`${s.lockup} ${gothic.className}`}>
        <div data-patch className={s.patch} />
        <p data-after className={`${s.after} ${s.meta} ${s.sponsor}`}><small>Title sponsor</small>To be announced</p>

        <h1 data-title className={`${s.title} ${anton.className}`} aria-label="IMPETUS X">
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
          <div className={s.clock}><Countdown /></div>
          <p className={`${s.meta} ${s.dates}`}><small>Feb 2027</small>13 · 14 · 15</p>
        </div>
      </div>
    </div>
  );
}
