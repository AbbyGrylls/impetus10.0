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
import { ChevronRight, ChevronUp } from "lucide-react";
import { gothic, sans } from "../../components/shared/fonts";
import page from "../../iam/iam.module.css"; // the sheets, colours and headings of the IAM page
import { teamsData, type Team } from "../data/teamsData";
import TeamRow from "./TeamRow";
import OptionWheel from "./OptionWheel";
import styles from "./Teams.module.css";

function isLeaderPost(post: string): boolean {
  const normalized = post.trim().toLowerCase();
  return (
    normalized === "coordinator" ||
    normalized === "joint coordinator" ||
    normalized.includes("head") ||
    normalized.includes("lead")
  );
}

// Leads first, a hairline, then the executives
function TeamRows({ team }: { team: Team }) {
  const leaders = team.members.filter((m) => isLeaderPost(m.post));
  const executives = team.members.filter((m) => !isLeaderPost(m.post));

  return (
    <div className={styles.rows}>
      <TeamRow members={leaders} />
      <TeamRow members={executives} />
    </div>
  );
}

function Title() {
  return (
    <header className={`${page.sheet} ${page.ink} ${styles.title}`}>
      <h1 className={gothic.className}>
        Meet the team<i>.</i>
      </h1>
      <p>The students who plan, build and run IMPETUS.</p>
    </header>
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
      target.getBoundingClientRect().top + window.scrollY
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
    <div className={`${page.root} ${sans.className} ${styles.root}`}>
      {/* PHONE / TABLET (< lg): a list of teams that opens one at a time */}
      <main className={`${page.sheets} lg:hidden`}>
        <Title />
        <div className={`${page.sheet} ${page.paper} ${styles.small}`}>
          {!mobileSelectedTeam ? (
            <div key="mobile-team-list" className={styles.mobileListEnter}>
              {teamsList.map((team) => (
                <button
                  key={team.slug}
                  type="button"
                  onClick={(e) => handleMobileSelectTeam(team.slug, e)}
                  className={styles.entry}
                >
                  <span data-team-label className={gothic.className}>
                    {team.teamName}
                  </span>
                  <i><ChevronRight size={18} aria-hidden="true" /></i>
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
                className={`${styles.entry} ${styles.open}`}
              >
                <h2 ref={mobileHeadingRef} className={gothic.className}>
                  {mobileSelectedTeam.teamName}
                </h2>
                <i><ChevronUp size={18} aria-hidden="true" /></i>
              </button>
              <div className={styles.mobileMembersEnter}>
                <TeamRows team={mobileSelectedTeam} />
              </div>
            </section>
          )}
        </div>
      </main>

      {/* DESKTOP (>= lg): every team is a sheet, paper and ink in turn */}
      <main className={`${page.sheets} hidden lg:block`}>
        <Title />
        {teamsList.map((team, idx) => (
          <section
            key={team.slug}
            id={team.slug}
            ref={(el) => {
              sectionRefs.current[idx] = el;
            }}
            aria-label={team.teamName}
            className={`${page.sheet} ${idx % 2 ? page.ink : page.paper}`}
          >
            <div className={styles.beside}>
              <header className={page.header}>
                <h2 className={gothic.className}>
                  {team.teamName}<i>.</i>
                </h2>
              </header>
              <TeamRows team={team} />
            </div>
          </section>
        ))}
      </main>

      <div className={styles.owTrack}>
        <aside
          aria-label="Team selector wheel"
          onPointerLeave={cancelHoverScroll}
          className={`${styles.owRail} ${gothic.className}`}
        >
          {/* White on purpose: .owRail blends it into ink on paper and paper on ink */}
          <OptionWheel
            items={teamNames}
            defaultSelected={0}
            selectedIndex={activeTeamIndex}
            textColor="#ffffff"
            activeColor="#ffffff"
            side="right"
            fontSize={1.3}
            spacing={2.5}
            curve={0.68}
            tilt={6}
            blur={0}
            fade={0.1}
            minOpacity={0.62}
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
    </div>
  );
}
