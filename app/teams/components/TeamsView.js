"use client";

import { useMemo, useRef, useState } from "react";
import { teamsData } from "../data/teamsData";
import TeamNav from "./TeamNav";
import LiquidDrag from "./LiquidDrag";
import styles from "./Teams.module.css";

function getRoleRank(post) {
  const normalized = (post || "").trim().toLowerCase();
  if (normalized === "coordinator") return 0;
  if (normalized === "joint coordinator") return 1;
  if (normalized.includes("head") || normalized.includes("lead")) return 2;
  return 3;
}

function getImageUrl(imgname) {
  if (!imgname) return "";
  if (typeof imgname === "string") return imgname;
  return imgname.src || "";
}

function normalizeExternalUrl(url) {
  if (!url) return null;
  const trimmed = url.trim();
  if (!trimmed) return null;
  if (trimmed.startsWith("http://") || trimmed.startsWith("https://")) {
    return trimmed;
  }
  return `https://${trimmed}`;
}

function normalizePhoneHref(phone) {
  if (!phone) return null;
  const cleaned = phone.trim().replace(/^=/, "+").replace(/\s+/g, "");
  return cleaned ? `tel:${cleaned}` : null;
}

export default function TeamsView() {
  const teamsList = teamsData.teams;
  const liquidRef = useRef(null);
  const [activeTeamIndex, setActiveTeamIndex] = useState(0);

  const teamSlides = useMemo(() => {
    return teamsList.map((team) => {
      const orderedMembers = [...team.members]
        .sort((a, b) => getRoleRank(a.post) - getRoleRank(b.post))
        .map((member) => ({
          ...member,
          image: getImageUrl(member.imgname),
        }));

      return {
        slug: team.slug,
        title: team.teamName,
        color: "#f5f5f5",
        members: orderedMembers,
      };
    });
  }, [teamsList]);

  const activeSlide = teamSlides[activeTeamIndex] ?? teamSlides[0];
  const activeMembers = activeSlide?.members ?? [];

  const handleSelectTeam = (nextIdx) => {
    if (nextIdx === activeTeamIndex) return;
    setActiveTeamIndex(nextIdx);
    liquidRef.current?.goTo(nextIdx);
  };

  return (
    <div
      className={`${styles.pageFade} relative min-h-screen bg-[#050505] text-white overflow-x-hidden flex flex-col`}
    >
      {/* Moving IMPETUS X Background Holograms & Glowing Purple Flames */}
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
        activeIndex={activeTeamIndex}
        onSelect={handleSelectTeam}
      />

      {/* Full-Viewport Seamless 9-Team LiquidDrag Stage */}
      <main className="relative z-10 w-full h-screen min-h-[600px] overflow-hidden">
        <h1 className="sr-only">
          IMPETUS X Team — {activeSlide?.title}
        </h1>

        <div className="w-full h-full">
          <LiquidDrag
            ref={liquidRef}
            items={teamSlides}
            initialIndex={0}
            duration={0.95}
            dragSensitivity={1}
            distortion={1}
            dispersion={1}
            shine={1}
            titleSize={1}
            imageSize={1}
            rotateImages={false}
            fontFamily="Space Grotesk, Helvetica Neue, Arial, sans-serif"
            fontWeight={700}
            maxDpr={2}
            draggable
            keyboard
            showArrows
            loop
            ariaLabel="IMPETUS X teams carousel"
            onIndexChange={setActiveTeamIndex}
          />
        </div>

        {/* Active Team Members Contact Strip (Minimal, Floating, No Outer Box) */}
        {activeMembers.length > 0 && (
          <div className="fixed bottom-4 sm:bottom-6 left-0 right-0 z-30 px-4 sm:px-6 flex flex-wrap items-center justify-center gap-3 pointer-events-none">
            {activeMembers.map((member, idx) => {
              const instaUrl = normalizeExternalUrl(member.insta);
              const linkedInUrl = normalizeExternalUrl(member.link);
              const phoneHref = normalizePhoneHref(member.phone);

              return (
                <div
                  key={`${activeSlide.slug}-${member.name}-${idx}`}
                  className="pointer-events-auto px-4 py-2 rounded-full bg-white/[0.06] backdrop-blur-md flex items-center gap-3 max-w-full"
                >
                  <div className="min-w-0">
                    <p className="text-xs font-semibold text-white uppercase tracking-tight truncate">
                      {member.name}
                    </p>
                    <p className="font-mono text-[9px] uppercase tracking-[0.18em] text-white/55 truncate">
                      {member.post}
                    </p>
                  </div>

                  {(instaUrl || linkedInUrl || phoneHref) && (
                    <div className="flex items-center gap-1.5 shrink-0">
                      {instaUrl && (
                        <a
                          href={instaUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={`${member.name} Instagram`}
                          className="w-7 h-7 rounded-full bg-white/[0.1] flex items-center justify-center text-white/85 hover:bg-white hover:text-black transition-all duration-200"
                        >
                          <svg
                            width="13"
                            height="13"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="1.75"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            aria-hidden="true"
                          >
                            <rect
                              width="20"
                              height="20"
                              x="2"
                              y="2"
                              rx="5"
                              ry="5"
                            />
                            <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                            <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
                          </svg>
                        </a>
                      )}

                      {linkedInUrl && (
                        <a
                          href={linkedInUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={`${member.name} LinkedIn`}
                          className="w-7 h-7 rounded-full bg-white/[0.1] flex items-center justify-center text-white/85 hover:bg-white hover:text-black transition-all duration-200"
                        >
                          <svg
                            width="13"
                            height="13"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="1.75"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            aria-hidden="true"
                          >
                            <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
                            <rect width="4" height="12" x="2" y="9" />
                            <circle cx="4" cy="4" r="2" />
                          </svg>
                        </a>
                      )}

                      {phoneHref && (
                        <a
                          href={phoneHref}
                          aria-label={`Call ${member.name}`}
                          className="w-7 h-7 rounded-full bg-white/[0.1] flex items-center justify-center text-white/85 hover:bg-white hover:text-black transition-all duration-200"
                        >
                          <svg
                            width="13"
                            height="13"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="1.75"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            aria-hidden="true"
                          >
                            <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
                          </svg>
                        </a>
                      )}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        )}
      </main>
    </div>
  );
}
