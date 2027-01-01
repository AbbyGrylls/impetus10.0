"use client";

import { useEffect, useState } from "react";
import { League_Gothic } from "next/font/google";
import { FEST_START, FEST_DAYS } from "./festData";
import s from "./Countdown.module.css";

const gothic = League_Gothic({ subsets: ["latin"] });
const DAY = 86400000;
const OPENED = Date.now();
const PREVIEW = { soon: 10 * DAY, live: -DAY, over: -10 * DAY }; // testing: ?fest=live

// A printing-press counter wheel: the digit strip rolls to the number
const Drum = ({ digit }) => (
  <span className={s.drum}>
    <span style={{ translate: `0 ${-digit * 10}%` }}>
      {[0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map((n) => <i key={n}>{n}</i>)}
    </span>
  </span>
);

const Gear = ({ turn }) => (
  <svg className={s.gear} viewBox="0 0 100 100" style={{ rotate: `${turn}deg` }} aria-hidden="true">
    <circle cx="50" cy="50" r="40" strokeWidth="13" strokeDasharray="11 9.94" />
    <circle cx="50" cy="50" r="28" strokeWidth="12" />
  </svg>
);

export default function Countdown() {
  const [now, setNow] = useState(null);
  useEffect(() => {
    setNow(Date.now());
    const id = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(id);
  }, []);
  if (now === null) return null;

  const test = new URLSearchParams(window.location.search).get("fest");
  const start = Object.hasOwn(PREVIEW, test) ? OPENED + PREVIEW[test] : Date.parse(FEST_START);
  const IST = 19800000;
  const end = Math.floor((start + IST) / DAY) * DAY - IST + FEST_DAYS * DAY;
  const turn = Math.floor(now / 1000) * 18; // one tooth per tick

  let body;
  if (now >= end) body = <p className={s.message}>That’s a wrap. Thank you for making IMPETUS X.</p>;
  else if (now >= start) {
    const day = Math.min(FEST_DAYS, Math.floor((now - start) / DAY) + 1);
    body = <p className={`${s.message} ${gothic.className} ${s.live}`}><b /> Live now · Day {day} of {FEST_DAYS}</p>;
  } else {
    const left = start - now;
    const units = [
      ["Days", Math.floor(left / DAY)],
      ["Hours", Math.floor(left / 3600000) % 24],
      ["Minutes", Math.floor(left / 60000) % 60],
      ["Seconds", Math.floor(left / 1000) % 60],
    ];
    body = (
      <div className={`${s.units} ${gothic.className}`} role="timer" aria-label={units.map(([l, v]) => `${v} ${l}`).join(", ")}>
        {units.map(([label, value]) => (
          <div key={label} aria-hidden="true">
            {[...String(value).padStart(2, "0")].map((d, i, all) => <Drum key={all.length - i} digit={+d} />)}
            <small>{label}</small>
          </div>
        ))}
      </div>
    );
  }

  return (
    <div className={s.press}>
      <Gear turn={turn} />
      {body}
      <Gear turn={-turn} />
    </div>
  );
}
