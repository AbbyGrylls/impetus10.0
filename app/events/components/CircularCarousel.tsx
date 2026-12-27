"use client";

import {
  CSSProperties,
  KeyboardEvent,
  PointerEvent as ReactPointerEvent,
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";

export type CircularCarouselItem = {
  src: string;
  alt: string;
  title?: string;
  category?: string;
  href?: string;
};

export type CircularCarouselProps = {
  items: CircularCarouselItem[];
  speed?: number;
  aspectRatio?: number;
  autoplay?: "off" | "step" | "spin";
  curve?: number;
  cardWidth?: number;
  gap?: number;
  radius?: number;
  perspective?: number;
  snap?: boolean;
  draggable?: boolean;
  wheel?: boolean;
  pauseOnHover?: boolean;
  showControls?: boolean;
  showCaption?: boolean;
  startIndex?: number;
  background?: string;
  onIndexChange?: (index: number) => void;
  onSelect?: (item: CircularCarouselItem, index: number) => void;
  className?: string;
  style?: CSSProperties;
};

const clamp = (value: number, min: number, max: number) =>
  Math.min(max, Math.max(min, value));

export default function CircularCarousel({
  items,
  speed = 33,
  aspectRatio = 0.5625,
  autoplay = "step",
  curve = 0.86,
  cardWidth = 210,
  gap = 18,
  radius = 150,
  perspective = 1100,
  snap = true,
  draggable = true,
  wheel = true,
  pauseOnHover = true,
  showControls = true,
  showCaption = true,
  startIndex = 0,
  background = "transparent",
  onIndexChange,
  onSelect,
  className = "",
  style,
}: CircularCarouselProps) {
  const count = items.length;
  const [rotation, setRotation] = useState(startIndex);
  const [dragging, setDragging] = useState(false);
  const [hovered, setHovered] = useState(false);
  const [paused, setPaused] = useState(false);
  const [viewportWidth, setViewportWidth] = useState(900);
  const rootRef = useRef<HTMLElement>(null);
  const rotationRef = useRef(rotation);
  const dragRef = useRef({
    pointerId: -1,
    startX: 0,
    startRotation: 0,
    lastX: 0,
    lastTime: 0,
    velocity: 0,
  });
  const lastStepRef = useRef(0);
  const frameRef = useRef<number | null>(null);

  useEffect(() => {
    rotationRef.current = rotation;
  }, [rotation]);

  useEffect(() => {
    const node = rootRef.current;
    if (!node) return;
    const observer = new ResizeObserver(([entry]) =>
      setViewportWidth(entry.contentRect.width),
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  const activeIndex = count
    ? ((Math.round(rotation) % count) + count) % count
    : 0;

  useEffect(() => {
    onIndexChange?.(activeIndex);
  }, [activeIndex, onIndexChange]);

  const goTo = useCallback(
    (index: number) => {
      if (!count) return;
      const current = rotationRef.current;
      const normalized = ((index % count) + count) % count;
      const currentNormalized = ((current % count) + count) % count;
      let delta = normalized - currentNormalized;
      if (delta > count / 2) delta -= count;
      if (delta < -count / 2) delta += count;
      setRotation(current + delta);
    },
    [count],
  );

  const next = useCallback(() => setRotation((value) => value + 1), []);
  const previous = useCallback(() => setRotation((value) => value - 1), []);

  useEffect(() => {
    if (count < 2 || autoplay === "off" || paused || (pauseOnHover && hovered) || dragging) return;

    let frame = 0;
    const tick = (time: number) => {
      if (autoplay === "spin") {
        // speed is expressed as degrees per second in continuous-spin mode.
        setRotation((value) => value + (speed / 360) * (1 / 60));
      } else if (!lastStepRef.current || time - lastStepRef.current >= Math.max(250, 1000 * (100 / Math.max(speed, 1)))) {
        lastStepRef.current = time;
        setRotation((value) => value + 1);
      }
      frame = requestAnimationFrame(tick);
      frameRef.current = frame;
    };
    frame = requestAnimationFrame(tick);
    frameRef.current = frame;
    return () => {
      cancelAnimationFrame(frame);
      frameRef.current = null;
      lastStepRef.current = 0;
    };
  }, [count, autoplay, paused, pauseOnHover, hovered, dragging, speed]);

  const onPointerDown = (event: ReactPointerEvent<HTMLDivElement>) => {
    if (!draggable || count < 2 || event.button !== 0) return;
    dragRef.current = {
      pointerId: event.pointerId,
      startX: event.clientX,
      startRotation: rotationRef.current,
      lastX: event.clientX,
      lastTime: performance.now(),
      velocity: 0,
    };
    event.currentTarget.setPointerCapture(event.pointerId);
    setDragging(true);
  };

  const onPointerMove = (event: ReactPointerEvent<HTMLDivElement>) => {
    if (!dragging || dragRef.current.pointerId !== event.pointerId) return;
    const now = performance.now();
    const elapsed = Math.max(now - dragRef.current.lastTime, 1);
    const delta = event.clientX - dragRef.current.lastX;
    dragRef.current.velocity = delta / elapsed;
    dragRef.current.lastX = event.clientX;
    dragRef.current.lastTime = now;
    const pixelsPerCard = Math.max(viewportWidth * 0.34, 150);
    setRotation(dragRef.current.startRotation - (event.clientX - dragRef.current.startX) / pixelsPerCard);
  };

  const onPointerUp = (event: ReactPointerEvent<HTMLDivElement>) => {
    if (!dragging || dragRef.current.pointerId !== event.pointerId) return;
    const flick = clamp(-dragRef.current.velocity * 180, -1.8, 1.8);
    setRotation((value) => {
      const target = value + flick;
      return snap ? Math.round(target) : target;
    });
    setDragging(false);
    dragRef.current.pointerId = -1;
  };

  const onWheel = (event: React.WheelEvent<HTMLDivElement>) => {
    if (!wheel || count < 2) return;
    const delta = Math.abs(event.deltaX) > Math.abs(event.deltaY) ? event.deltaX : event.deltaY;
    if (Math.abs(delta) < 4) return;
    event.preventDefault();
    setRotation((value) => value + delta * 0.0025);
  };

  const onKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (event.key === "ArrowRight") {
      event.preventDefault();
      next();
    } else if (event.key === "ArrowLeft") {
      event.preventDefault();
      previous();
    } else if (event.key === " ") {
      event.preventDefault();
      setPaused((value) => !value);
    }
  };

  const safeWidth = Math.min(cardWidth, Math.max(150, viewportWidth * 0.52));
  const cardHeight = safeWidth / Math.max(aspectRatio, 0.2);
  const angleStep = 360 / Math.max(count, 1);
  const ringRadius = radius ?? Math.max(
    (safeWidth + gap) / (2 * Math.tan(Math.PI / Math.max(count, 3))),
    safeWidth * 0.9,
  );
  const stageHeight = clamp(cardHeight + 160, 420, 700);
  const curveStrength = clamp(curve, 0, 1);

  const cards = useMemo(() => {
    return items.map((item, index) => {
      let offset = index - rotation;
      if (offset > count / 2) offset -= count;
      if (offset < -count / 2) offset += count;
      const angle = offset * angleStep;
      const distanceFromFront = Math.abs(offset);
      const normalizedDistance = clamp(distanceFromFront / Math.max(count / 2, 1), 0, 1);
      const scale = 1 - normalizedDistance * 0.22 * curveStrength;
      const opacity = 1 - normalizedDistance * 0.62 * curveStrength;
      const bend = offset * (8 + curveStrength * 12);
      const isActive = index === activeIndex;

      const cardStyle: CSSProperties = {
        width: safeWidth,
        height: cardHeight,
        left: "50%",
        top: "50%",
        marginLeft: -safeWidth / 2,
        marginTop: -cardHeight / 2,
        transform: `rotateY(${angle}deg) translateZ(${ringRadius}px) rotateZ(${-bend * 0.08}deg) scale(${scale})`,
        opacity,
        zIndex: 100 - Math.round(distanceFromFront * 3),
        transition: dragging
          ? "none"
          : "transform 650ms cubic-bezier(.2,.72,.2,1), opacity 650ms ease",
      };

      return (
        <button
          key={`${item.src}-${index}`}
          type="button"
          className="absolute overflow-hidden rounded-xl border border-white/15 bg-neutral-900 text-left shadow-[0_24px_70px_rgba(0,0,0,.45)] outline-none focus-visible:ring-2 focus-visible:ring-orange-400"
          style={cardStyle}
          aria-label={`${item.title ?? item.alt}${isActive ? ", selected" : ", focus item"}`}
          aria-current={isActive ? "true" : undefined}
          onClick={() => {
            if (!isActive) {
              goTo(index);
              return;
            }
            onSelect?.(item, index);
            if (item.href) window.location.assign(item.href);
          }}
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={item.src}
            alt={item.alt}
            draggable={false}
            className="h-full w-full select-none object-cover"
          />
          <span className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/5 to-black/10" />
          {item.category && (
            <span className="absolute left-4 top-4 rounded-full border border-white/25 bg-black/30 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.18em] text-white/90 backdrop-blur">
              {item.category}
            </span>
          )}
          {item.title && (
            <span className="absolute bottom-4 left-4 right-4 text-lg font-bold tracking-wide text-white drop-shadow-lg">
              {item.title}
            </span>
          )}
        </button>
      );
    });
  }, [items, rotation, count, angleStep, safeWidth, cardHeight, ringRadius, curveStrength, dragging, activeIndex, goTo, onSelect]);

  return (
    <section
      ref={rootRef}
      className={`relative isolate w-full overflow-hidden ${className}`}
      style={{ background, ...style }}
      aria-label="Circular event carousel"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      <div
        className={`relative mx-auto w-full ${draggable ? (dragging ? "cursor-grabbing" : "cursor-grab") : ""}`}
        style={{ height: stageHeight, perspective }}
      >
        <div
          className="absolute inset-0 touch-pan-y select-none"
          style={{ transformStyle: "preserve-3d" }}
          onPointerDown={onPointerDown}
          onPointerMove={onPointerMove}
          onPointerUp={onPointerUp}
          onPointerCancel={onPointerUp}
          onWheel={onWheel}
          onKeyDown={onKeyDown}
          tabIndex={0}
          role="region"
          aria-roledescription="carousel"
        >
          <div
            className="absolute inset-0"
            style={{
              transformStyle: "preserve-3d",
              transform: `rotateY(${-rotation * angleStep}deg)`,
              transition: dragging ? "none" : "transform 650ms cubic-bezier(.2,.72,.2,1)",
            }}
          >
            {cards}
          </div>
          <div className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-black/20 to-transparent" />
        </div>
      </div>

      {(showCaption || showControls) && (
        <div className="relative z-[150] mx-auto flex w-full max-w-5xl flex-wrap items-center justify-between gap-4 px-5 pb-5 text-white">
          {showCaption ? (
            <div className="min-w-0 flex-1 text-center sm:text-left">
              <p className="truncate text-lg font-bold tracking-wide md:text-xl">
                {items[activeIndex]?.title ?? items[activeIndex]?.alt ?? ""}
              </p>
              {items[activeIndex]?.category && (
                <p className="mt-1 text-[10px] uppercase tracking-[0.24em] text-white/50">
                  {items[activeIndex].category}
                </p>
              )}
            </div>
          ) : <div className="flex-1" />}
          {showControls && (
            <div className="flex items-center gap-3">
              <button type="button" onClick={previous} className="grid size-10 place-items-center rounded-full border border-white/20 transition hover:bg-white/10" aria-label="Previous event">←</button>
              <span className="min-w-[58px] text-center font-mono text-xs text-white/65">
                {String(activeIndex + 1).padStart(2, "0")} / {String(count).padStart(2, "0")}
              </span>
              <button type="button" onClick={next} className="grid size-10 place-items-center rounded-full border border-white/20 transition hover:bg-white/10" aria-label="Next event">→</button>
              {autoplay !== "off" && (
                <button type="button" onClick={() => setPaused((value) => !value)} className="grid size-10 place-items-center rounded-full border border-white/20 text-xs transition hover:bg-white/10" aria-label={paused ? "Resume autoplay" : "Pause autoplay"}>
                  {paused ? "▶" : "Ⅱ"}
                </button>
              )}
            </div>
          )}
        </div>
      )}
    </section>
  );
}
