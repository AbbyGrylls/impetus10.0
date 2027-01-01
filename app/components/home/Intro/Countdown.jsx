"use client";

import { useEffect, useState } from "react";
import { gothic } from "../../shared/fonts";
import { FEST_START, FEST_DAYS } from "../../shared/siteData";
import s from "./Countdown.module.css";

const DAY = 86400000;
const OPENED = Date.now();
const PREVIEW = { soon: 10 * DAY, live: -DAY / 24, over: -10 * DAY }; // testing: ?fest=live

// Counts down to the fest. Other pages can pass their own event: an opening time and, for a single day, a closing time.
export default function Countdown({ from = FEST_START, until = "", over = "That’s a wrap. Thank you for making IMPETUS X." }) {
  const [now, setNow] = useState(null);
  useEffect(() => {
    setNow(Date.now());
    const id = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(id);
  }, []);
  if (now === null) return null;

  const test = new URLSearchParams(window.location.search).get("fest");
  const start = Object.hasOwn(PREVIEW, test) ? OPENED + PREVIEW[test] : Date.parse(from);
  const IST = 19800000;
  const end = until
    ? start + Date.parse(until) - Date.parse(from)
    : Math.floor((start + IST) / DAY) * DAY - IST + FEST_DAYS * DAY;

  let body;
  if (now >= end) body = <p className={s.message}>{over}</p>;
  else if (now >= start) {
    const day = Math.min(FEST_DAYS, Math.floor((now - start) / DAY) + 1);
    body = <p className={`${s.message} ${gothic.className} ${s.live}`}><b /> Live now{!until && ` · Day ${day} of ${FEST_DAYS}`}</p>;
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
          <div key={label} className={s.unit} aria-hidden="true">
            <span className={s.value}>
              {/* A new key restarts the slide, so only the digits that change move */}
              {[...String(value).padStart(2, "0")].map((d, i, all) => <i key={all.length - i}><b key={d}>{d}</b></i>)}
            </span>
            <small>{label}</small>
          </div>
        ))}
      </div>
    );
  }

  return body;
}
