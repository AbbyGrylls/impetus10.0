"use client";

import { useEffect, useRef, useState } from "react";

export type ConcaveCarouselItem = {
  src: string;
  alt: string;
  title?: string;
  subtitle?: string;
  href?: string;
};

export default function ConvexCarousel({ items }: { items: ConcaveCarouselItem[] }) {
  const root = useRef<HTMLElement>(null);
  const start = useRef<number | null>(null);
  const moved = useRef(false);
  const [turn, setTurn] = useState(0);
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
    const observer = new IntersectionObserver(([entry]) => {
      setVisible(entry.isIntersecting);
    });
    observer.observe(el);

    // Pin for one pass. Scrolling adds steps without resetting autoplay.
    let previous = 0;
    function scroll() {
      if (!el) return;
      const height = el.firstElementChild?.clientHeight || 1;
      const next = Math.max(0, Math.min(count, Math.round(-el.getBoundingClientRect().top / (height * 0.8))));
      const delta = next - previous;
      previous = next;
      if (delta) setTurn(t => t + delta);
    }
    scroll();
    window.addEventListener("scroll", scroll, { passive: true });
    window.addEventListener("resize", scroll);
    return () => {
      observer.disconnect();
      motion.removeEventListener("change", update);
      window.removeEventListener("scroll", scroll);
      window.removeEventListener("resize", scroll);
    };
  }, [count]);

  useEffect(() => {
    if (!visible || paused || reduced || count < 2) return;
    const timer = window.setTimeout(() => setTurn(t => t + 1), 3200);
    return () => window.clearTimeout(timer);
  }, [turn, visible, paused, reduced, count]);

  if (!count) return null;
  const at = (n: number) => items[((n % count) + count) % count];
  const current = at(turn);
  const button = "size-11 rounded-full border border-white/30 hover:bg-white/15";

  return (
    <section ref={root} aria-label="Event gallery"
      style={{ height: (count > 1 ? 140 + count * 80 : 100) + "dvh" }}>
      <div className="sticky top-0 flex h-dvh flex-col items-center justify-center overflow-hidden bg-[#0a0a0a] text-white"
        onKeyDown={e => {
          if (e.key === "ArrowLeft" || e.key === "ArrowRight") {
            e.preventDefault();
            setTurn(t => t + (e.key === "ArrowLeft" ? -1 : 1));
          }
        }}>
        <div className="relative w-full touch-pan-y select-none"
          style={{ height: "min(56vw,52dvh)" }}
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
            if (count > 1 && Math.abs(dx) > 28) setTurn(t => t + Math.sign(dx));
          }}>
          {(count > 1 ? [-2, -1, 0, 1, 2] : [0]).map(d => {
            const card = at(turn + d);
            const depth = Math.abs(d);
            return (
              <button key={turn + d} aria-label={card.title || card.alt}
                tabIndex={d === 0 ? 0 : -1} aria-hidden={depth > 1}
                className="absolute left-1/2 top-1/2 h-full aspect-[1.25] overflow-hidden rounded-[14px] transition-[transform,opacity,filter] duration-700 ease-in-out motion-reduce:transition-none"
                style={{
                  transform: `translate(-50%,-50%) translateX(${d * 87}%) perspective(1200px) rotateY(${d * 34}deg) scale(${1 - depth * 0.24})`,
                  zIndex: 3 - depth,
                  opacity: depth > 1 ? 0 : 1,
                  pointerEvents: depth > 1 ? "none" : "auto",
                  filter: `brightness(${d ? 0.65 : 1})`,
                  WebkitBoxReflect: "below 8px linear-gradient(transparent 65%,rgba(255,255,255,.06))",
                }}
                onClick={e => {
                  if (e.detail && moved.current) return;
                  if (d) setTurn(t => t + d);
                  else if (card.href) window.location.assign(card.href);
                }}>
                <img src={card.src} alt={card.alt} draggable={false}
                  className="pointer-events-none h-full w-full object-cover" />
              </button>
            );
          })}
        </div>
        <div className="relative z-10 mt-[6dvh] flex w-full items-center justify-center gap-3">

          {count > 1 && <button className={button} aria-label="Previous event"
            onClick={() => setTurn(t => t - 1)}>←</button>}
          <div className="w-[44%] max-w-xs text-center">
            <a href={current.href} className="block truncate">{current.title}</a>
            <p className="truncate text-xs text-neutral-400">{current.subtitle}</p>
          </div>
          {count > 1 && <button className={button} aria-label="Next event"
            onClick={() => setTurn(t => t + 1)}>→</button>}
        </div>
        {count > 1 && !reduced && <button className="relative mt-3 text-sm text-neutral-300"
          onClick={() => setPaused(p => !p)}>{paused ? "Play" : "Pause"}</button>}
      </div>
    </section>
  );
}
