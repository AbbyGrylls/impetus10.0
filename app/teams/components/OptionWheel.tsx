"use client";

import { useCallback, useEffect, useRef, useState, type PointerEvent } from "react";
import styles from "./OptionWheel.module.css";

interface OptionWheelProps {
  items: string[];
  selectedIndex: number;
  onSelectItem: (index: number) => void;
}

const ROW = 46; // px between names at the middle
const STEP = (6 * Math.PI) / 180; // how far round the wheel one name sits from the next
const RADIUS = ROW / STEP;
const SMOOTHING = 0.16; // seconds

// The names sit on the rim of a wheel and turn with the page. They stay level, so they stay readable.
// Click a name, or drag the wheel and let go, to jump to that team.
export default function OptionWheel({ items, selectedIndex, onSelectItem }: OptionWheelProps) {
  const itemRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const pos = useRef(selectedIndex);
  const target = useRef(selectedIndex);
  const raf = useRef(0);
  const drag = useRef<{ y: number; start: number } | null>(null);
  const moved = useRef(false);
  const [dragging, setDragging] = useState(false);

  const turnTo = useCallback((value: number) => {
    target.current = value;
    cancelAnimationFrame(raf.current);
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let last = performance.now();

    const step = (now: number) => {
      const dt = Math.min(Math.max(now - last, 0) / 1000, 0.05);
      last = now;
      pos.current += (target.current - pos.current) * (1 - Math.exp(-dt / SMOOTHING));
      const settled = still || Math.abs(target.current - pos.current) < 0.001;
      if (settled) pos.current = target.current;

      itemRefs.current.forEach((el, i) => {
        if (!el) return;
        const d = i - pos.current;
        const angle = Math.max(-Math.PI / 2, Math.min(Math.PI / 2, d * STEP));
        const x = RADIUS * (1 - Math.cos(angle)) * 0.22;
        const scale = 1 + 0.15 * Math.max(0, 1 - Math.abs(d));
        el.style.transform = `translate(${x.toFixed(2)}px, calc(${(RADIUS * Math.sin(angle)).toFixed(2)}px - 50%)) scale(${scale.toFixed(3)})`;
        el.style.opacity = Math.max(0.62, 1 - Math.abs(d) * 0.12).toFixed(3);
      });
      if (!settled) raf.current = requestAnimationFrame(step);
    };
    raf.current = requestAnimationFrame(step);
  }, []);

  useEffect(() => {
    if (!drag.current) turnTo(selectedIndex);
  }, [selectedIndex, turnTo]);
  useEffect(() => () => cancelAnimationFrame(raf.current), []);

  const onPointerDown = (e: PointerEvent<HTMLElement>) => {
    if (e.button !== 0) return;
    drag.current = { y: e.clientY, start: target.current };
    moved.current = false;
  };
  const onPointerMove = (e: PointerEvent<HTMLElement>) => {
    if (!drag.current) return;
    const dy = e.clientY - drag.current.y;
    if (!moved.current) {
      if (Math.abs(dy) < 5) return;
      moved.current = true;
      setDragging(true);
      e.currentTarget.setPointerCapture(e.pointerId);
    }
    turnTo(Math.max(0, Math.min(items.length - 1, drag.current.start - dy / ROW)));
  };
  const onPointerEnd = () => {
    if (!drag.current) return;
    drag.current = null;
    setDragging(false);
    if (!moved.current) return;
    const index = Math.round(target.current);
    turnTo(index);
    onSelectItem(index);
  };

  return (
    <nav
      aria-label="Teams"
      className={`${styles.wheel} ${dragging ? styles.dragging : ""}`}
      onPointerDown={onPointerDown}
      onPointerMove={onPointerMove}
      onPointerUp={onPointerEnd}
      onPointerCancel={onPointerEnd}
      onPointerLeave={onPointerEnd}
    >
      {items.map((label, index) => (
        <button
          key={label}
          ref={(el) => {
            itemRefs.current[index] = el;
          }}
          type="button"
          aria-current={selectedIndex === index ? "true" : undefined}
          className={styles.item}
          onClick={() => {
            if (!moved.current) onSelectItem(index);
            moved.current = false;
          }}
        >
          <span>{label}</span>
        </button>
      ))}
    </nav>
  );
}
