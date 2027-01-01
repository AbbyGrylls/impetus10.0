"use client";

// TEMPORARY: delete this file and <DebugControls /> before launch.
import { useRef, useState } from "react";
import gsap from "gsap";
import { SEEN } from "./timing";
import s from "./ImpetusIntro.module.css";

export default function DebugControls({ root, timeline }) {
  const [frozenAt, setFrozenAt] = useState(null);
  const running = useRef([]);

  const toggle = () => {
    if (frozenAt === null) {
      running.current = root.current.getAnimations({ subtree: true }).filter((a) => a.playState === "running");
      running.current.forEach((a) => a.pause());
      gsap.globalTimeline.pause();
      setFrozenAt(timeline.current?.time().toFixed(2) ?? "0");
    } else {
      running.current.forEach((a) => a.play());
      gsap.globalTimeline.resume();
      setFrozenAt(null);
    }
  };

  const replay = () => {
    try { sessionStorage.removeItem(SEEN); } catch {}
    window.location.reload();
  };

  return (
    <div className={s.controls}>
      <button onClick={toggle}>{frozenAt === null ? "Freeze" : `Resume (at ${frozenAt}s)`}</button>
      <button onClick={replay}>Replay</button>
      <button data-skip onClick={() => timeline.current?.progress(1)}>Skip intro</button>
    </div>
  );
}
