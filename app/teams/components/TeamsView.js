"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { teamsData } from "../data/teamsData";
import TeamNav from "./TeamNav";
import TeamCard from "./TeamCard";
import styles from "./Teams.module.css";

function isCoordinator(post) {
  const normalized = post.trim().toLowerCase();
  return normalized === "coordinator" || normalized === "joint coordinator";
}

function isHeadOrLead(post) {
  const normalized = post.trim().toLowerCase();
  return (
    !isCoordinator(post) &&
    (normalized.includes("head") || normalized.includes("lead"))
  );
}

function getTierGridClass(count) {
  if (count <= 1) {
    return "grid grid-cols-1 max-w-[276px] mx-auto gap-7";
  }
  if (count === 2) {
    return "grid grid-cols-1 sm:grid-cols-2 max-w-[590px] mx-auto gap-7";
  }
  return "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 max-w-4xl mx-auto gap-7";
}

export default function TeamsView() {
  const teamsList = teamsData.teams;
  const [activeIndex, setActiveIndex] = useState(0);

  const stageRef = useRef(null);
  const trackRef = useRef(null);
  const dispRef = useRef(null);
  const turbRef = useRef(null);
  const slideRefs = useRef([]);

  const physicsRef = useRef({
    currentX: 0,
    targetX: 0,
    velocity: 0,
    isDragging: false,
    moved: false,
    startX: 0,
    lastX: 0,
    dragBaseX: 0,
    stageWidth: 1,
    activeIndex: 0,
    rafId: null,
  });

  const [isDraggingUI, setIsDraggingUI] = useState(false);

  const measureAndSnap = useCallback((idx, instant = false) => {
    const stage = stageRef.current;
    if (!stage) return;
    const width = stage.clientWidth || 1;
    physicsRef.current.stageWidth = width;
    physicsRef.current.targetX = -idx * width;
    if (instant) {
      physicsRef.current.currentX = -idx * width;
      physicsRef.current.velocity = 0;
    }
  }, []);

  useEffect(() => {
    physicsRef.current.activeIndex = activeIndex;
    measureAndSnap(activeIndex, false);
  }, [activeIndex, measureAndSnap]);

  useEffect(() => {
    const physics = physicsRef.current;
    measureAndSnap(physics.activeIndex, true);

    const handleResize = () => {
      measureAndSnap(physics.activeIndex, true);
    };
    window.addEventListener("resize", handleResize);

    let time = 0;
    const tick = () => {
      time += 0.016;

      if (!physics.isDragging) {
        const force = (physics.targetX - physics.currentX) * 0.045;
        physics.velocity = (physics.velocity + force) * 0.84;
        physics.currentX += physics.velocity;

        if (
          Math.abs(physics.targetX - physics.currentX) < 0.25 &&
          Math.abs(physics.velocity) < 0.1
        ) {
          physics.currentX = physics.targetX;
          physics.velocity = 0;
        }
      }

      const speed = Math.abs(physics.velocity);
      const clampedVel = Math.max(-45, Math.min(45, physics.velocity));
      const warpScale = Math.min(48, speed * 1.9);
      const skewDeg = Math.max(-12, Math.min(12, -clampedVel * 0.32));
      const rotateY = Math.max(-10, Math.min(10, clampedVel * 0.26));
      const scaleY = 1 - Math.min(0.05, speed * 0.0018);

      if (trackRef.current) {
        trackRef.current.style.transform = `translate3d(${physics.currentX.toFixed(2)}px, 0, 0)`;
      }

      if (dispRef.current) {
        dispRef.current.setAttribute("scale", warpScale.toFixed(2));
      }

      if (turbRef.current && warpScale > 0.5) {
        const freqX = (0.012 + Math.min(0.02, speed * 0.0004)).toFixed(4);
        const freqY = (0.03 + Math.sin(time * 4) * 0.005).toFixed(4);
        turbRef.current.setAttribute("baseFrequency", `${freqX} ${freqY}`);
      }

      slideRefs.current.forEach((slideEl) => {
        if (!slideEl) return;
        slideEl.style.transform =
          warpScale > 0.3
            ? `perspective(1100px) rotateY(${rotateY.toFixed(2)}deg) skewX(${skewDeg.toFixed(
                2
              )}deg) scaleY(${scaleY.toFixed(3)})`
            : "perspective(1100px) rotateY(0deg) skewX(0deg) scaleY(1)";
      });

      physics.rafId = requestAnimationFrame(tick);
    };

    physics.rafId = requestAnimationFrame(tick);

    return () => {
      window.removeEventListener("resize", handleResize);
      if (physics.rafId) {
        cancelAnimationFrame(physics.rafId);
      }
    };
  }, [measureAndSnap]);

  const handleSelectTeam = (nextIdx) => {
    setActiveIndex(nextIdx);
  };

  const handlePointerDown = (e) => {
    if (e.target.closest("a, button")) return;
    const p = physicsRef.current;
    p.isDragging = true;
    p.moved = false;
    p.startX = e.clientX;
    p.lastX = e.clientX;
    p.dragBaseX = p.currentX;
    p.velocity = 0;
  };

  const handlePointerMove = (e) => {
    const p = physicsRef.current;
    if (!p.isDragging) return;

    const dx = e.clientX - p.startX;
    if (!p.moved && Math.abs(dx) > 6) {
      p.moved = true;
      setIsDraggingUI(true);
      try {
        e.currentTarget.setPointerCapture(e.pointerId);
      } catch {
        // Ignore if pointer capture is unavailable
      }
    }

    if (!p.moved) return;

    const frameDx = e.clientX - p.lastX;
    p.lastX = e.clientX;
    p.velocity = frameDx * 1.15;

    const maxOffset = 120;
    const minOffset = -(teamsList.length - 1) * p.stageWidth - 120;
    p.currentX = Math.max(minOffset, Math.min(maxOffset, p.dragBaseX + dx));
  };

  const handlePointerUp = () => {
    const p = physicsRef.current;
    if (!p.isDragging) return;

    const wasMoved = p.moved;
    p.isDragging = false;
    p.moved = false;
    setIsDraggingUI(false);

    if (wasMoved) {
      const projectedX = p.currentX + p.velocity * 6;
      const rawIdx = Math.round(-projectedX / p.stageWidth);
      const clampedIdx = Math.max(0, Math.min(teamsList.length - 1, rawIdx));
      if (clampedIdx !== activeIndex) {
        setActiveIndex(clampedIdx);
      } else {
        p.targetX = -clampedIdx * p.stageWidth;
      }
    }
  };

  const currentTeam = teamsList[activeIndex];

  return (
    <div
      className={`${styles.pageFade} relative min-h-screen bg-[#050505] text-white overflow-x-hidden`}
    >
      {/* SVG Liquid Displacement Filter */}
      <svg className="sr-only" aria-hidden="true">
        <defs>
          <filter
            id="team-liquid-warp"
            x="-10%"
            y="-10%"
            width="120%"
            height="120%"
          >
            <feTurbulence
              ref={turbRef}
              type="fractalNoise"
              baseFrequency="0.012 0.03"
              numOctaves="2"
              seed="5"
              result="noise"
            />
            <feDisplacementMap
              ref={dispRef}
              in="SourceGraphic"
              in2="noise"
              scale="0"
              xChannelSelector="R"
              yChannelSelector="G"
            />
          </filter>
        </defs>
      </svg>

      {/* Moving IMPETUS X Background Holograms & Purple Flames */}
      <div aria-hidden="true" className={styles.holoLayer}>
        <div className={styles.purpleFlameLeft} />
        <div className={styles.purpleFlameCenter} />
        <div className={styles.purpleFlameRight} />
        <div className={styles.holoRing} />
        <div className={styles.holoTrackTop}>
          <span className={styles.holoText}>IMPETUS X</span>
          <span className={styles.holoText}>IMPETUS X</span>
          <span className={styles.holoText}>IMPETUS X</span>
          <span className={styles.holoText}>IMPETUS X</span>
        </div>
        <div className={styles.holoTrackBottom}>
          <span className={styles.holoText}>IMPETUS X</span>
          <span className={styles.holoText}>IMPETUS X</span>
          <span className={styles.holoText}>IMPETUS X</span>
          <span className={styles.holoText}>IMPETUS X</span>
        </div>
      </div>

      {/* Borderless Navbar + Team Selector + Mobile Hamburger */}
      <TeamNav
        teams={teamsList}
        activeIndex={activeIndex}
        onSelect={handleSelectTeam}
      />

      {/* Main Team Showcase with Liquid Drag */}
      <main className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-6 sm:pt-10 pb-20 sm:pb-24">
        <h1 className="sr-only">IMPETUS X Team — {currentTeam.teamName}</h1>

        {/* Liquid Drag Carousel Viewport */}
        <div
          ref={stageRef}
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerUp}
          onPointerCancel={handlePointerUp}
          onPointerLeave={handlePointerUp}
          className={`w-full overflow-hidden touch-pan-y select-none py-2 ${
            isDraggingUI ? "cursor-grabbing" : "cursor-grab"
          }`}
          style={{ filter: "url(#team-liquid-warp)" }}
        >
          <div ref={trackRef} className="flex items-start will-change-transform">
            {teamsList.map((team, tIdx) => {
              const coordinators = team.members.filter((m) =>
                isCoordinator(m.post)
              );
              const leads = team.members.filter((m) => isHeadOrLead(m.post));
              const executives = team.members.filter(
                (m) => !isCoordinator(m.post) && !isHeadOrLead(m.post)
              );

              return (
                <section
                  key={team.slug}
                  ref={(el) => {
                    slideRefs.current[tIdx] = el;
                  }}
                  aria-label={team.teamName}
                  aria-hidden={tIdx !== activeIndex}
                  className="w-full shrink-0 space-y-12 px-1 will-change-transform"
                >
                  {coordinators.length > 0 && (
                    <div className={getTierGridClass(coordinators.length)}>
                      {coordinators.map((person, idx) => (
                        <TeamCard
                          key={`${team.slug}-coord-${person.name}-${idx}`}
                          person={person}
                          tier="coordinator"
                          index={idx}
                        />
                      ))}
                    </div>
                  )}

                  {leads.length > 0 && (
                    <div className={getTierGridClass(leads.length)}>
                      {leads.map((person, idx) => (
                        <TeamCard
                          key={`${team.slug}-lead-${person.name}-${idx}`}
                          person={person}
                          tier="lead"
                          index={idx}
                        />
                      ))}
                    </div>
                  )}

                  {executives.length > 0 && (
                    <div className={getTierGridClass(executives.length)}>
                      {executives.map((person, idx) => (
                        <TeamCard
                          key={`${team.slug}-exec-${person.name}-${idx}`}
                          person={person}
                          tier="executive"
                          index={idx}
                        />
                      ))}
                    </div>
                  )}
                </section>
              );
            })}
          </div>
        </div>
      </main>
    </div>
  );
}
