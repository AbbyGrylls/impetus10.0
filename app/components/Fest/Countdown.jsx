"use client";

import { useEffect, useState } from "react";
import { League_Gothic } from "next/font/google";
import { FEST_START, FEST_DAYS } from "./festData";
import s from "./Countdown.module.css";

const gothic = League_Gothic({ subsets: ["latin"] });
const DAY = 86400000;

export default function Countdown() {
  const [now, setNow] = useState(null); // null on the server, so no mismatch

  useEffect(() => {
    setNow(Date.now());
    const id = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(id);
  }, []);

  if (now === null) return null;
  const start = Date.parse(FEST_START);
  if (Number.isNaN(start)) return <p className={s.note}>Dates to be announced</p>;

  // The fest ends at midnight IST after its last day
  const IST = 19800000;
  const end = Math.floor((start + IST) / DAY) * DAY - IST + FEST_DAYS * DAY;

  if (now >= end) return <p className={s.note}>That’s a wrap. Thank you for making IMPETUS X.</p>;

  if (now >= start) {
    const day = Math.min(FEST_DAYS, Math.floor((now - start) / DAY) + 1);
    return (
      <p className={`${s.live} ${gothic.className}`} role="status">
        <i /> Live now <span>Day {day} of {FEST_DAYS}</span>
      </p>
    );
  }

  const left = start - now;
  const parts = [
    [Math.floor(left / DAY), "Days"],
    [Math.floor(left / 3600000) % 24, "Hours"],
    [Math.floor(left / 60000) % 60, "Mins"],
    [Math.floor(left / 1000) % 60, "Secs"],
  ];
  return (
    <div className={s.clock} role="timer" aria-label="Time left until IMPETUS X">
      {parts.map(([value, label]) => (
        <div key={label}>
          <b className={gothic.className}>{String(value).padStart(2, "0")}</b>
          <span>{label}</span>
        </div>
      ))}
    </div>
  );
}
