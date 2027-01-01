"use client";

import { useEffect, useRef, useState } from "react";
import { League_Gothic, Old_Standard_TT } from "next/font/google";
import ArchiveBackground from "../ArchiveBackground/ArchiveBackground";
import { STATS, MAIN_EVENTS } from "./festData";
import s from "./TenthPaper.module.css";

const gothic = League_Gothic({ subsets: ["latin"] });
const serif = Old_Standard_TT({ subsets: ["latin"], weight: ["400", "700"] });

export default function TenthPaper() {
  const box = useRef(null);
  const [progress, setProgress] = useState(0);

  // Count the figures up once the intro has finished
  useEffect(() => {
    const section = box.current.closest("section");
    let frame, begun;
    const run = () => {
      if (frame || !section.hasAttribute("data-done")) return;
      const step = (time) => {
        begun ??= time;
        const p = Math.min((time - begun) / 1600, 1);
        setProgress(1 - (1 - p) ** 3);
        if (p < 1) frame = requestAnimationFrame(step);
      };
      frame = requestAnimationFrame(step);
    };
    const observer = new MutationObserver(run);
    observer.observe(section, { attributes: true, attributeFilter: ["data-done"] });
    run();
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
    };
  }, []);

  // A fragment, so the existing ".tenth > div" jitter rule still matches the background
  return (
    <>
      <ArchiveBackground veil={0.35} />
      <div ref={box} className={`${s.front} ${serif.className}`}>
        <header className={s.panel}>
          <p className={`${s.masthead} ${gothic.className}`}>The Impetus Chronicle</p>
          <p className={s.dateline}><span>IIEST Shibpur</span><span>Special tenth edition</span></p>
        </header>

        <footer className={s.panel}>
          <p className={s.kicker}>Main events</p>
          <ul className={s.events}>
            {MAIN_EVENTS.map((e) => <li key={e}>{e}</li>)}
          </ul>
          <dl className={s.stats}>
            {STATS.map(({ value, suffix = "", label }) => (
              <div key={label}>
                <dt className={gothic.className}>{Math.round(value * progress).toLocaleString("en-IN")}{suffix}</dt>
                <dd>{label}</dd>
              </div>
            ))}
          </dl>
        </footer>
      </div>
    </>
  );
}
