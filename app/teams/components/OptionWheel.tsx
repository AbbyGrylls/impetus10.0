"use client";

import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type CSSProperties,
  type KeyboardEvent,
  type PointerEvent,
} from "react";
import styles from "./OptionWheel.module.css";

interface OptionWheelProps {
  items: string[];
  defaultSelected?: number;
  selectedIndex?: number;
  onSelectItem?: (index: number, item: string) => void;
  onHoverItem?: (index: number, item: string) => void;
  onLeaveItem?: () => void;
  textColor?: string;
  activeColor?: string;
  side?: "left" | "right";
  fontSize?: number;
  spacing?: number;
  curve?: number;
  tilt?: number;
  blur?: number;
  fade?: number;
  minOpacity?: number;
  smoothing?: number;
  inset?: number;
  loop?: boolean;
  draggable?: boolean;
  className?: string;
}

interface WheelConfig {
  count: number;
  items: string[];
  rowH: number;
  curve: number;
  tilt: number;
  blur: number;
  fade: number;
  minOpacity: number;
  side: "left" | "right";
  loop: boolean;
  smoothing: number;
  draggable: boolean;
}

interface DragState {
  y: number;
  start: number;
  id: number;
}

type WheelCSSStyle = CSSProperties & Record<`--${string}`, string>;

const HOVER_MOVE_THRESHOLD_PX = 10;

export default function OptionWheel({
  items,
  defaultSelected = 0,
  selectedIndex: controlledIndex,
  onSelectItem,
  onHoverItem,
  onLeaveItem,
  textColor = "#c8c8d2",
  activeColor = "#ffffff",
  side = "left",
  fontSize = 3,
  spacing = 1.4,
  curve = 0.7,
  tilt = 6,
  blur = 0.5,
  fade = 0.1,
  minOpacity = 0.45,
  smoothing = 220,
  inset = 36,
  loop = false,
  draggable = true,
  className = "",
}: OptionWheelProps) {
  const rootRef = useRef<HTMLDivElement | null>(null);
  const itemRefs = useRef<(HTMLDivElement | null)[]>([]);
  const posRef = useRef(defaultSelected);
  const targetRef = useRef(defaultSelected);
  const rafRef = useRef<number | null>(null);
  const lastRef = useRef(0);
  const cfgRef = useRef<WheelConfig>({
    count: items.length,
    items,
    rowH: Math.max(fontSize * spacing * 16, 1),
    curve,
    tilt,
    blur,
    fade,
    minOpacity,
    side,
    loop,
    smoothing,
    draggable,
  });
  const onSelectItemRef = useRef(onSelectItem);
  const onHoverItemRef = useRef(onHoverItem);
  const onLeaveItemRef = useRef(onLeaveItem);
  const selectedRef = useRef(defaultSelected);
  const dragRef = useRef<DragState | null>(null);
  const dragMovedRef = useRef(false);
  const isInteractingRef = useRef(false);
  const suppressHoverUntilRef = useRef(0);
  const lastTriggerPointerRef = useRef<{ x: number; y: number } | null>(null);
  const lastHoveredIdxRef = useRef<number | null>(null);
  const [selectedIndex, setSelectedIndex] = useState(defaultSelected);
  const [isDragging, setIsDragging] = useState(false);

  const normalizeIndex = useCallback((value: number, count: number) => {
    if (count === 0) return 0;
    return ((Math.round(value) % count) + count) % count;
  }, []);

  const shortestDelta = useCallback(
    (from: number, toIndex: number, count: number, shouldLoop: boolean) => {
      const fromMod = ((from % count) + count) % count;
      let d = toIndex - fromMod;
      if (shouldLoop && count > 1) {
        if (d > count / 2) d -= count;
        else if (d < -count / 2) d += count;
      }
      return d;
    },
    []
  );

  const startLoop = useCallback(() => {
    if (rafRef.current != null) {
      cancelAnimationFrame(rafRef.current);
    }
    lastRef.current = performance.now();

    const step = (now: number) => {
      const dt = Math.min((now - lastRef.current) / 1000, 0.05);
      lastRef.current = now;
      const cfg = cfgRef.current;
      const tau = Math.max(cfg.smoothing, 1) / 1000;
      const k = 1 - Math.exp(-dt / tau);

      const target = targetRef.current;
      const cur = posRef.current;
      let next = cur + (target - cur) * k;
      const settled = Math.abs(target - next) < 0.001;
      if (settled) next = target;
      posRef.current = next;

      const els = itemRefs.current;
      const n = cfg.count;
      const mirror = cfg.side === "right" ? -1 : 1;
      const tiltRad = (cfg.tilt * Math.PI) / 180;
      const R = tiltRad > 0.0005 ? cfg.rowH / tiltRad : 0;

      for (let i = 0; i < n; i += 1) {
        const el = els[i];
        if (!el) continue;
        let d = i - next;
        if (cfg.loop && n > 1) {
          d = ((d % n) + n) % n;
          if (d > n / 2) d -= n;
        }
        const dist = Math.abs(d);
        let x = 0;
        let y = d * cfg.rowH;
        let rot = 0;
        if (R > 0) {
          const ang = Math.max(-Math.PI / 2, Math.min(Math.PI / 2, d * tiltRad));
          y = R * Math.sin(ang);
          x = -mirror * R * (1 - Math.cos(ang)) * cfg.curve;
          rot = (mirror * ang * 180) / Math.PI;
        }
        el.style.transform = `translate(${x.toFixed(2)}px, calc(${y.toFixed(2)}px - 50%)) rotate(${rot.toFixed(3)}deg)`;
        el.style.opacity = String(Math.max(cfg.minOpacity, 1 - dist * cfg.fade));
        el.style.filter =
          cfg.blur > 0 ? `blur(${(dist * cfg.blur).toFixed(2)}px)` : "none";
        el.style.setProperty(
          "--ow-p",
          Math.max(0, 1 - Math.min(dist, 1)).toFixed(4)
        );
      }

      rafRef.current = settled ? null : requestAnimationFrame(step);
    };

    rafRef.current = requestAnimationFrame(step);
  }, []);

  useEffect(() => {
    const remPx =
      parseFloat(getComputedStyle(document.documentElement).fontSize) || 16;
    onSelectItemRef.current = onSelectItem;
    onHoverItemRef.current = onHoverItem;
    onLeaveItemRef.current = onLeaveItem;
    cfgRef.current = {
      count: items.length,
      items,
      rowH: Math.max(fontSize * spacing * remPx, 1),
      curve,
      tilt,
      blur,
      fade,
      minOpacity,
      side,
      loop,
      smoothing,
      draggable,
    };
    startLoop();
  }, [
    items,
    onSelectItem,
    onHoverItem,
    onLeaveItem,
    fontSize,
    spacing,
    curve,
    tilt,
    blur,
    fade,
    minOpacity,
    side,
    loop,
    smoothing,
    draggable,
    startLoop,
  ]);

  const applyTarget = useCallback(
    (value: number, snap: boolean, notify = false) => {
      const cfg = cfgRef.current;
      if (cfg.count === 0) return;
      let v = value;
      if (!cfg.loop) v = Math.min(Math.max(v, 0), Math.max(cfg.count - 1, 0));
      if (snap) v = Math.round(v);
      targetRef.current = v;
      const idx = normalizeIndex(v, cfg.count);
      if (idx !== selectedRef.current) {
        selectedRef.current = idx;
        setSelectedIndex(idx);
      }
      startLoop();
      if (notify) {
        suppressHoverUntilRef.current = performance.now() + 450;
        onSelectItemRef.current?.(idx, cfg.items[idx]);
      }
    },
    [normalizeIndex, startLoop]
  );

  const handlePointerDown = useCallback((e: PointerEvent<HTMLDivElement>) => {
    if (!cfgRef.current.draggable) return;
    onLeaveItemRef.current?.();
    dragRef.current = { y: e.clientY, start: targetRef.current, id: e.pointerId };
    dragMovedRef.current = false;
    isInteractingRef.current = true;
    lastTriggerPointerRef.current = { x: e.clientX, y: e.clientY };
    setIsDragging(true);
  }, []);

  const handlePointerMove = useCallback(
    (e: PointerEvent<HTMLDivElement>) => {
      const drag = dragRef.current;
      if (!drag) return;
      const dy = e.clientY - drag.y;
      if (!dragMovedRef.current && Math.abs(dy) > 4) {
        dragMovedRef.current = true;
        rootRef.current?.setPointerCapture(drag.id);
      }
      if (dragMovedRef.current) {
        suppressHoverUntilRef.current = performance.now() + 450;
        applyTarget(drag.start - dy / cfgRef.current.rowH, false, false);
      }
    },
    [applyTarget]
  );

  const handlePointerEnd = useCallback((e: PointerEvent<HTMLDivElement>) => {
    if (!dragRef.current) return;
    const moved = dragMovedRef.current;
    dragRef.current = null;
    isInteractingRef.current = false;
    lastTriggerPointerRef.current = { x: e.clientX, y: e.clientY };
    setIsDragging(false);
    if (moved) {
      applyTarget(targetRef.current, true, false);
    }
  }, [applyTarget]);

  // Only fire hover selection when the user genuinely moves their pointer onto
  // an item — never when wheel rotation slides a new item under a stationary cursor.
  const handleItemPointerMove = useCallback(
    (index: number, e: PointerEvent<HTMLDivElement>) => {
      if (dragRef.current || isInteractingRef.current) return;
      const prev = lastTriggerPointerRef.current;
      const movedEnough =
        !prev ||
        Math.hypot(e.clientX - prev.x, e.clientY - prev.y) >=
          HOVER_MOVE_THRESHOLD_PX;

      if (performance.now() < suppressHoverUntilRef.current && !movedEnough) {
        return;
      }
      if (!movedEnough) return;
      if (lastHoveredIdxRef.current === index) return;

      lastTriggerPointerRef.current = { x: e.clientX, y: e.clientY };
      lastHoveredIdxRef.current = index;
      suppressHoverUntilRef.current = performance.now() + 500;
      onHoverItemRef.current?.(index, cfgRef.current.items[index]);
    },
    []
  );

  const handleItemPointerLeave = useCallback((index: number) => {
    if (lastHoveredIdxRef.current === index) {
      lastHoveredIdxRef.current = null;
      onLeaveItemRef.current?.();
    }
  }, []);

  const handleRootPointerLeave = useCallback(() => {
    lastHoveredIdxRef.current = null;
    lastTriggerPointerRef.current = null;
    onLeaveItemRef.current?.();
  }, []);

  const handleItemClick = useCallback(
    (index: number, e: PointerEvent<HTMLDivElement> | React.MouseEvent<HTMLDivElement>) => {
      if (dragMovedRef.current) {
        dragMovedRef.current = false;
        return;
      }
      const cfg = cfgRef.current;
      const d = shortestDelta(targetRef.current, index, cfg.count, cfg.loop);
      lastTriggerPointerRef.current = { x: e.clientX, y: e.clientY };
      lastHoveredIdxRef.current = index;
      applyTarget(targetRef.current + d, true, true);
    },
    [applyTarget, shortestDelta]
  );

  const handleKeyDown = useCallback(
    (e: KeyboardEvent<HTMLDivElement>) => {
      let delta: number | null = null;
      if (e.key === "ArrowUp" || e.key === "ArrowLeft") delta = -1;
      else if (e.key === "ArrowDown" || e.key === "ArrowRight") delta = 1;
      if (delta == null) return;
      e.preventDefault();
      applyTarget(Math.round(targetRef.current) + delta, true, true);
    },
    [applyTarget]
  );

  useEffect(() => {
    if (
      typeof controlledIndex !== "number" ||
      dragRef.current ||
      isInteractingRef.current
    ) {
      return;
    }
    const cfg = cfgRef.current;
    if (!cfg.count) return;
    const normalized = normalizeIndex(controlledIndex, cfg.count);
    if (normalized === selectedRef.current) return;

    const d = shortestDelta(targetRef.current, normalized, cfg.count, cfg.loop);
    targetRef.current += d;
    selectedRef.current = normalized;
    suppressHoverUntilRef.current = performance.now() + 450;
    setSelectedIndex(normalized);
    startLoop();
  }, [controlledIndex, normalizeIndex, shortestDelta, startLoop]);

  useEffect(
    () => () => {
      if (rafRef.current != null) cancelAnimationFrame(rafRef.current);
      rafRef.current = null;
    },
    []
  );

  const wheelStyle: WheelCSSStyle = {
    "--ow-text-color": textColor,
    "--ow-active-color": activeColor,
    "--ow-font-size": `${fontSize}rem`,
    "--ow-inset": `${inset}px`,
  };

  return (
    <div
      ref={rootRef}
      role="listbox"
      tabIndex={0}
      aria-label="Option wheel"
      className={`${styles.optionWheel}${side === "right" ? ` ${styles.right}` : ""}${
        isDragging ? ` ${styles.optionWheelDragging}` : ""
      }${className ? ` ${className}` : ""}`}
      style={wheelStyle}
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={handlePointerEnd}
      onPointerCancel={handlePointerEnd}
      onPointerLeave={handleRootPointerLeave}
      onKeyDown={handleKeyDown}
    >
      {items.map((label, index) => (
        <div
          key={`${label}-${index}`}
          ref={(el) => {
            itemRefs.current[index] = el;
          }}
          role="option"
          aria-selected={selectedIndex === index}
          className={`${styles.item}${
            selectedIndex === index ? ` ${styles.selected}` : ""
          }`}
          onPointerMove={(e) => handleItemPointerMove(index, e)}
          onPointerLeave={() => handleItemPointerLeave(index)}
          onClick={(e) => handleItemClick(index, e)}
        >
          <span className={styles.label}>{label}</span>
        </div>
      ))}
    </div>
  );
}
