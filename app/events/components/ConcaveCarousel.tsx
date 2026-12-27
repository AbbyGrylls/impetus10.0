"use client";
import EventShader from "./EventShader";

import { useEffect, useRef, useState } from "react";

export type ConcaveCarouselItem = {
  id: string; description?: string; location?: string;
  alt: string;
  title?: string;
  subtitle?: string;
  href?: string;
};

export default function ConvexCarousel({ items, circular = false }: { circular?: boolean; items: ConcaveCarouselItem[] }) {
  const root = useRef<HTMLElement>(null);
  const start = useRef<number | null>(null);
  const moved = useRef(false);
  const [turn, setTurn] = useState(0);
  const [focused, setFocused] = useState(false);
  const [paused, setPaused] = useState(false);
  const [visible, setVisible] = useState(false);
  const [reduced, setReduced] = useState(false);
  const count = items.length;

  useEffect(() => {
    const el = root.current;
    if (!el || count < 2) return;
    const motion = matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReduced(motion.matches);
    update();
    motion.addEventListener("change", update);
    if (!circular) {
      const sync = () => {
        const height = el.firstElementChild?.clientHeight;
        if (!height) return;
        const progress = Math.min(count - 1, Math.max(0,
          -el.getBoundingClientRect().top / (height * 0.8)));
        const index = Math.floor(progress);
        // Settle each card before the next transition.
        const u = Math.max(0, Math.min(1, (progress - index - 0.12) / 0.76));
        setTurn(motion.matches ? Math.round(progress) : index + u * u * (3 - 2 * u));
      };
      sync();
      window.addEventListener("scroll", sync, { passive: true });
      window.addEventListener("resize", sync);
      motion.addEventListener("change", sync);
      return () => {
        window.removeEventListener("scroll", sync);
        window.removeEventListener("resize", sync);
        motion.removeEventListener("change", sync);
        motion.removeEventListener("change", update);
      };
    }
    const observer = new IntersectionObserver(([entry]) => {
      setVisible(entry.isIntersecting);
    });
    observer.observe(el);

    return () => {
      observer.disconnect();
      motion.removeEventListener("change", update);
    };
  }, [count, circular]);

  useEffect(() => {
    if (!circular || !visible || focused || paused || reduced || count < 2) return;
    const timer = window.setTimeout(() => setTurn(t => t + 1), 3200);
    return () => window.clearTimeout(timer);
  }, [turn, visible, focused, paused, reduced, count, circular]);

  if (!count) return null;
  const at = (n: number) => items[((n % count) + count) % count];
  const last = count - 1;
  const position = circular ? Math.round(turn) : Math.min(last, Math.max(0, turn));
  const active = Math.round(position);
  const current = at(active);

  function move(delta: number) {
    if (circular) {
      setTurn(t => Math.round(t) + delta);
      return;
    }
    const el = root.current;
    const height = el?.firstElementChild?.clientHeight;
    const target = active + delta;
    if (!el || !height || target < 0 || target > last) return;
    window.scrollTo({
      top: window.scrollY + el.getBoundingClientRect().top + target * height * 0.8,
      behavior: reduced ? "instant" : "smooth",
    });
  }
  const button = "size-11 rounded-full border border-white/30 hover:bg-white/15 disabled:opacity-30";

  return (
    <section ref={root} aria-label="Event gallery"
      style={{ height: circular ? "min(78dvh, 560px)" : (count > 1 ? 140 + last * 80 : 100) + "dvh" }}>
      <div style={{ height: circular ? "100%" : "100dvh" }} className="sticky top-0 flex flex-col items-center justify-center overflow-hidden bg-[#0a0a0a] text-white"
        onKeyDown={e => {
          if (e.key === "ArrowLeft" || e.key === "ArrowRight") {
            e.preventDefault();
            move(e.key === "ArrowLeft" ? -1 : 1);
          }
        }}>
        <div className="relative w-full touch-pan-y select-none"
          onFocus={() => setFocused(true)} onBlur={() => setFocused(false)}
          style={{ height: circular ? "min(64vw,45dvh,290px)" : "min(86vw,58dvh,400px)" }}
          onPointerDown={e => {
            if (!e.isPrimary || e.button !== 0) return;
            start.current = e.clientX;
            moved.current = false;
            (e.target as HTMLElement).setPointerCapture(e.pointerId);
          }}
          onPointerCancel={() => { start.current = null; }}
          onPointerUp={e => {
            if (start.current === null) return;
            const dx = start.current - e.clientX;
            start.current = null;
            moved.current = Math.abs(dx) > 10;
            if (count > 1 && Math.abs(dx) > 28) move(Math.sign(dx));
          }}>
          {(count > 1 ? (circular ? [-3, -2, -1, 0, 1, 2, 3] : [-2, -1, 0, 1, 2]) : [0]).map(d => {
            const index = active + d;
            if (!circular && (index < 0 || index > last)) return null;
            const card = circular ? at(index) : items[index];
            const offset = index - position;
            const depth = Math.abs(offset);
            return (
              <div key={index} aria-hidden={depth > (circular ? 2 : 1)}
                className="absolute left-1/2 top-1/2 h-full aspect-[4/5] overflow-hidden rounded-[14px] transition-[transform,opacity,filter] duration-700 ease-in-out motion-reduce:transition-none"
                style={{
                  transitionDuration: circular ? undefined : "0ms",
                  transform: circular ? `translate(-50%,-50%) translateY(395%) rotate(${d * 12}deg) translateY(-395%)` : `translate(-50%,-50%) translateX(${offset * 87}%) perspective(1200px) rotateY(${offset * 34}deg) scale(${1 - depth * 0.24})`,
                  zIndex: 3 - Math.abs(d),
                  opacity: circular ? (depth > 2 ? 0 : 1) : Math.max(0, Math.min(1, 2 - depth)),
                  pointerEvents: depth > (circular ? 2 : 1) ? "none" : "auto",
                  filter: `brightness(${1 - 0.35 * Math.min(1, depth)})`,
                  WebkitBoxReflect: "below 8px linear-gradient(transparent 65%,rgba(255,255,255,.06))",
                }}>
                <button type="button" aria-label={card.title || card.alt}
                  className="absolute inset-0" tabIndex={d === 0 ? 0 : -1}
                  onClick={e => {
                    if (e.detail && moved.current) return;
                    if (d) move(d);
                    else if (card.href) window.location.assign(card.href);
                  }} />
                <EventShader {...card} actionsFocusable={d === 0} />
              </div>
            );
          })}
        </div>
        <div className="relative z-10 mt-[6dvh] flex w-full items-center justify-center gap-3">

          {count > 1 && <button className={button} aria-label="Previous event"
            disabled={!circular && active === 0} onClick={() => move(-1)}>←</button>}
          <div className="w-[44%] max-w-xs text-center">
            <a href={current.href} className="block truncate">{current.title}</a>
            <p className="truncate text-xs text-neutral-400">{current.subtitle}</p>
          </div>
          {count > 1 && <button className={button} aria-label="Next event"
            disabled={!circular && active === last} onClick={() => move(1)}>→</button>}
        </div>
        {circular && count > 1 && !reduced && <button className="relative mt-3 text-sm text-neutral-300"
          onClick={() => setPaused(p => !p)}>{paused ? "Play" : "Pause"}</button>}
      </div>
    </section>
  );
}
