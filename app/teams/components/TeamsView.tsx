"use client";

import {
  useCallback,
  useEffect,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
  type MouseEvent,
} from "react";
import { Anton } from "next/font/google";
import { teamsData, type Team } from "../data/teamsData";
import TeamRow from "./TeamRow";
import OptionWheel from "./OptionWheel";
import ArchiveBackground from "./ArchiveBackground";
import styles from "./Teams.module.css";

const anton = Anton({ subsets: ["latin"], weight: "400" });

function isLeaderPost(post: string): boolean {
  const normalized = post.trim().toLowerCase();
  return (
    normalized === "coordinator" ||
    normalized === "joint coordinator" ||
    normalized.includes("head") ||
    normalized.includes("lead")
  );
}

function renderTeamRows(team: Team, dividerClassName: string) {
  const leaders = team.members.filter((m) => isLeaderPost(m.post));
  const executives = team.members.filter((m) => !isLeaderPost(m.post));
  const hasBothRows = leaders.length > 0 && executives.length > 0;

  return (
    <>
      {leaders.length > 0 && <TeamRow members={leaders} />}

      {hasBothRows && (
        <div
          aria-hidden="true"
          className={`${dividerClassName} h-px w-full bg-gradient-to-r from-white/22 via-white/12 to-transparent`}
        />
      )}

      {executives.length > 0 && <TeamRow members={executives} />}
    </>
  );
}

export default function TeamsView() {
  const teamsList = teamsData.teams;
  const sectionRefs = useRef<(HTMLElement | null)[]>([]);
  const mobileHeadingRef = useRef<HTMLHeadingElement | null>(null);
  const mobileFlipRef = useRef<{ top: number; left: number } | null>(null);
  const ignoreScrollRef = useRef(0);
  const hoverTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const [activeTeamIndex, setActiveTeamIndex] = useState(0);
  const [mobileSelectedSlug, setMobileSelectedSlug] = useState<string | null>(
    null
  );
  const [wheelHovered, setWheelHovered] = useState(false);

  const teamNames = useMemo(
    () => teamsList.map((team) => team.teamName),
    [teamsList]
  );

  const mobileSelectedTeam = useMemo(
    () => teamsList.find((team) => team.slug === mobileSelectedSlug) ?? null,
    [teamsList, mobileSelectedSlug]
  );

  useEffect(() => {
    let rafId = 0;

    const updateActiveFromScroll = () => {
      rafId = 0;
      if (performance.now() < ignoreScrollRef.current) return;
      const sections = sectionRefs.current;
      if (!sections.length) return;

      const anchorY = window.innerHeight * 0.32;
      let nextIdx = 0;

      for (let i = 0; i < sections.length; i += 1) {
        const el = sections[i];
        if (!el) continue;
        const rect = el.getBoundingClientRect();
        if (rect.top <= anchorY) {
          nextIdx = i;
        } else {
          break;
        }
      }

      const atBottom =
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 8;
      if (atBottom) {
        nextIdx = sections.length - 1;
      }

      setActiveTeamIndex((prev) => (prev === nextIdx ? prev : nextIdx));
    };

    const onScroll = () => {
      if (performance.now() >= ignoreScrollRef.current && hoverTimerRef.current) {
        clearTimeout(hoverTimerRef.current);
        hoverTimerRef.current = null;
      }
      if (!rafId) rafId = requestAnimationFrame(updateActiveFromScroll);
    };

    const onScrollEnd = () => {
      ignoreScrollRef.current = 0;
      if (!rafId) rafId = requestAnimationFrame(updateActiveFromScroll);
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("scrollend", onScrollEnd, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    onScroll();

    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("scrollend", onScrollEnd);
      window.removeEventListener("resize", onScroll);
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, []);

  useEffect(() => {
    return () => {
      if (hoverTimerRef.current) clearTimeout(hoverTimerRef.current);
    };
  }, []);

  const cancelHoverScroll = useCallback(() => {
    if (hoverTimerRef.current) {
      clearTimeout(hoverTimerRef.current);
      hoverTimerRef.current = null;
    }
  }, []);

  const handleMobileSelectTeam = useCallback(
    (slug: string, e: MouseEvent<HTMLButtonElement>) => {
      const labelEl = e.currentTarget.querySelector("[data-team-label]");
      const rect = (labelEl ?? e.currentTarget).getBoundingClientRect();
      mobileFlipRef.current = { top: rect.top, left: rect.left };
      setMobileSelectedSlug(slug);
      window.scrollTo({ top: 0, behavior: "instant" });
    },
    []
  );

  useLayoutEffect(() => {
    const el = mobileHeadingRef.current;
    const from = mobileFlipRef.current;
    if (!mobileSelectedSlug || !el || !from) return;

    mobileFlipRef.current = null;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const to = el.getBoundingClientRect();
    const dx = from.left - to.left;
    const dy = from.top - to.top;

    if (Math.abs(dx) < 2 && Math.abs(dy) < 2) return;

    el.style.transition = "none";
    el.style.transform = `translate3d(${dx.toFixed(1)}px, ${dy.toFixed(1)}px, 0)`;

    const raf = requestAnimationFrame(() => {
      el.style.transition = "transform 560ms cubic-bezier(0.16, 1, 0.3, 1)";
      el.style.transform = "translate3d(0, 0, 0)";
    });

    return () => cancelAnimationFrame(raf);
  }, [mobileSelectedSlug]);

  const handleMobileBackToList = useCallback(() => {
    setMobileSelectedSlug(null);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, []);

  const scrollToTeam = useCallback((nextIdx: number) => {
    const target = sectionRefs.current[nextIdx];
    setActiveTeamIndex(nextIdx);
    if (!target) return;

    const targetTop = Math.max(
      0,
      target.getBoundingClientRect().top + window.scrollY - 36
    );
    const distance = Math.abs(targetTop - window.scrollY);
    const lockMs = Math.min(1800, Math.max(700, distance * 0.45 + 350));
    ignoreScrollRef.current = performance.now() + lockMs;

    window.scrollTo({ top: targetTop, behavior: "smooth" });
  }, []);

  const handleWheelPick = useCallback(
    (nextIdx: number) => {
      cancelHoverScroll();
      scrollToTeam(nextIdx);
    },
    [cancelHoverScroll, scrollToTeam]
  );

  const handleWheelHoverItem = useCallback(
    (nextIdx: number) => {
      cancelHoverScroll();
      hoverTimerRef.current = setTimeout(() => {
        hoverTimerRef.current = null;
        scrollToTeam(nextIdx);
      }, 1000);
    },
    [cancelHoverScroll, scrollToTeam]
  );

  return (
    <div
      className={`${styles.pageFade} relative min-h-screen bg-[#050505] text-white overflow-x-clip`}
    >
      <div aria-hidden="true" className={styles.holoLayer}>
        <div className={styles.archiveBg}>
          <ArchiveBackground veil={0.12} />
        </div>
        <div className={styles.holoRing} />
      </div>

      {/* MOBILE / TABLET (< lg) */}
      <main className="lg:hidden relative z-10 w-full px-5 sm:px-8 md:pl-20 pt-[10px] md:pt-8 pb-20">
        <header className="h-11 md:h-auto flex items-center justify-center md:justify-start mb-4 md:mb-6">
          <h1
            className={`${anton.className} ${styles.teamHeading} text-xl sm:text-2xl md:text-4xl uppercase text-white tracking-[0.06em]`}
          >
            Meet the Team
          </h1>
        </header>

        {!mobileSelectedTeam ? (
          <div key="mobile-team-list" className={styles.mobileListEnter}>
            {teamsList.map((team) => (
              <button
                key={team.slug}
                type="button"
                onClick={(e) => handleMobileSelectTeam(team.slug, e)}
                className="group w-full py-4 sm:py-5 border-b border-white/12 flex items-center justify-between gap-4 text-left cursor-pointer"
              >
                <span
                  data-team-label
                  className={`${anton.className} ${styles.teamHeading} text-2xl sm:text-3xl uppercase text-white/90 group-hover:text-white transition-colors duration-200`}
                >
                  {team.teamName}
                </span>
                <svg
                  width="20"
                  height="20"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                  className="text-white/45 group-hover:text-white shrink-0 transition-transform duration-200 group-hover:translate-x-1"
                >
                  <path d="m9 18 6-6-6-6" />
                </svg>
              </button>
            ))}
          </div>
        ) : (
          <section
            key={mobileSelectedTeam.slug}
            aria-label={mobileSelectedTeam.teamName}
          >
            <button
              type="button"
              onClick={handleMobileBackToList}
              aria-expanded={true}
              aria-label={`Close ${mobileSelectedTeam.teamName} and show all teams`}
              className="group w-full pb-4 mb-5 border-b border-white/15 flex items-center justify-between gap-3 text-left cursor-pointer"
            >
              <h2
                ref={mobileHeadingRef}
                className={`${anton.className} ${styles.teamHeading} text-2xl sm:text-3xl uppercase text-white will-change-transform`}
              >
                {mobileSelectedTeam.teamName}
              </h2>
              <svg
                width="22"
                height="22"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
                className="text-white/65 group-hover:text-white shrink-0 transition-transform duration-300"
              >
                <path d="m18 15-6-6-6 6" />
              </svg>
            </button>

            <div className={styles.mobileMembersEnter}>
              {renderTeamRows(mobileSelectedTeam, "my-4")}
            </div>
          </section>
        )}
      </main>

      {/* DESKTOP (>= lg) */}
      <main className="hidden lg:block relative z-10 w-[calc(100%-268px)] ml-0 mr-auto pl-20 xl:pl-24 pr-4 pt-8 pb-36">
        <header className="pb-4 mb-8 border-b border-white/20">
          <h1
            className={`${anton.className} ${styles.teamHeading} text-5xl xl:text-6xl uppercase text-white tracking-[0.04em]`}
          >
            Meet the Team
          </h1>
        </header>

        <div className="w-full">
          {teamsList.map((team, idx) => (
            <section
              key={team.slug}
              id={team.slug}
              data-team-index={idx}
              ref={(el) => {
                sectionRefs.current[idx] = el;
              }}
              aria-label={team.teamName}
              className="scroll-mt-9 pt-12 pb-14 first:pt-0 border-b border-white/15 last:border-b-0"
            >
              <h2
                className={`${anton.className} ${styles.teamHeading} text-3xl xl:text-4xl uppercase text-white/95 mb-6`}
              >
                {team.teamName}
              </h2>

              <div>{renderTeamRows(team, "my-7")}</div>
            </section>
          ))}
        </div>
      </main>

      <div
        aria-hidden="true"
        className={`${styles.owBackdrop}${wheelHovered ? ` ${styles.owBackdropActive}` : ""}`}
      />

      <aside
        aria-label="Team selector wheel"
        onPointerEnter={() => setWheelHovered(true)}
        onPointerLeave={() => {
          cancelHoverScroll();
          setWheelHovered(false);
        }}
        className={styles.owRail}
      >
        <OptionWheel
          items={teamNames}
          defaultSelected={0}
          selectedIndex={activeTeamIndex}
          textColor="#c8c8d2"
          activeColor="#ffffff"
          side="right"
          fontSize={0.82}
          spacing={3.35}
          curve={0.68}
          tilt={6}
          blur={0.45}
          fade={0.1}
          minOpacity={0.46}
          smoothing={220}
          inset={34}
          loop
          draggable
          onHoverItem={handleWheelHoverItem}
          onLeaveItem={cancelHoverScroll}
          onSelectItem={handleWheelPick}
        />
      </aside>
    </div>
  );
}
