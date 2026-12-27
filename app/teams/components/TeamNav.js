"use client";

import { useState } from "react";

export default function TeamNav({ teams, activeIndex, onSelect }) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleSelect = (idx) => {
    onSelect(idx);
    setMobileOpen(false);
  };

  return (
    <header className="sticky top-0 z-40 w-full bg-[#050505]/80 backdrop-blur-md">
      {/* Top Navbar */}
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        <div className="flex items-baseline gap-3">
          <span className="font-mono text-xs sm:text-sm font-bold uppercase tracking-[0.28em] text-white">
            IMPETUS X
          </span>
          <span className="font-mono text-[11px] uppercase tracking-[0.22em] text-white/45">
            Team
          </span>
        </div>

        {/* Mobile Active Team + Hamburger Button */}
        <div className="flex items-center gap-3 md:hidden">
          <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-white/75 truncate max-w-[160px]">
            {teams[activeIndex]?.teamName}
          </span>
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? "Close team menu" : "Open team menu"}
            className="w-10 h-10 flex items-center justify-center text-white hover:text-white/70 transition-colors cursor-pointer"
          >
            {mobileOpen ? (
              <svg
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.75"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M18 6 6 18" />
                <path d="m6 6 12 12" />
              </svg>
            ) : (
              <svg
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.75"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <line x1="4" x2="20" y1="7" y2="7" />
                <line x1="4" x2="20" y1="12" y2="12" />
                <line x1="4" x2="20" y1="17" y2="17" />
              </svg>
            )}
          </button>
        </div>

        {/* Desktop Team Counter */}
        <div className="hidden md:flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.2em] text-white/50">
          <span className="text-white font-semibold">
            {String(activeIndex + 1).padStart(2, "0")}
          </span>
          <span>/</span>
          <span>{String(teams.length).padStart(2, "0")}</span>
        </div>
      </div>

      {/* Desktop Borderless Team Navigation */}
      <nav
        aria-label="Team categories"
        className="hidden md:flex max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pb-4 flex-wrap items-center justify-center gap-x-6 gap-y-2.5"
      >
        {teams.map((team, idx) => {
          const isActive = activeIndex === idx;

          return (
            <button
              key={team.slug}
              type="button"
              onClick={() => handleSelect(idx)}
              aria-pressed={isActive}
              className={`relative py-1.5 font-mono text-[11px] uppercase tracking-[0.16em] transition-colors duration-300 cursor-pointer ${
                isActive
                  ? "text-white font-semibold"
                  : "text-white/45 hover:text-white/85"
              }`}
            >
              {team.teamName}
              <span
                aria-hidden="true"
                className={`absolute left-0 right-0 -bottom-0.5 h-[2px] bg-white transition-all duration-300 origin-center ${
                  isActive ? "scale-x-100 opacity-100" : "scale-x-0 opacity-0"
                }`}
              />
            </button>
          );
        })}
      </nav>

      {/* Mobile Hamburger Drawer */}
      {mobileOpen && (
        <nav
          aria-label="Mobile team categories"
          className="md:hidden bg-[#070707]/95 backdrop-blur-xl px-4 py-4 flex flex-col gap-1 shadow-[0_20px_40px_rgba(0,0,0,0.85)]"
        >
          {teams.map((team, idx) => {
            const isActive = activeIndex === idx;

            return (
              <button
                key={team.slug}
                type="button"
                onClick={() => handleSelect(idx)}
                aria-pressed={isActive}
                className={`w-full text-left px-3 py-2.5 rounded-[6px] font-mono text-xs uppercase tracking-[0.16em] transition-colors duration-200 cursor-pointer flex items-center justify-between ${
                  isActive
                    ? "bg-white text-black font-semibold"
                    : "text-white/70 hover:text-white hover:bg-white/5"
                }`}
              >
                <span className="truncate">{team.teamName}</span>
                <span
                  className={`text-[10px] ${
                    isActive ? "text-black/60" : "text-white/35"
                  }`}
                >
                  {String(idx + 1).padStart(2, "0")}
                </span>
              </button>
            );
          })}
        </nav>
      )}
    </header>
  );
}
