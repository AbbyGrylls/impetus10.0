"use client";

import { useState } from "react";

export default function TeamNav({ teams, activeIndex, onSelect }) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleSelect = (idx) => {
    onSelect(idx);
    setMobileOpen(false);
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-40 w-full bg-transparent pointer-events-none">
      <div className="w-full px-5 sm:px-8 h-16 sm:h-20 flex items-center justify-between">
        {/* Top-Left IMPETUS X Mark (matches uploaded brand aesthetic) */}
        <div
          aria-label="IMPETUS X"
          className="flex items-center select-none shrink-0 pointer-events-auto"
        >
          <svg
            viewBox="0 0 320 68"
            className="h-7 sm:h-9 w-auto"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            aria-hidden="true"
          >
            <text
              x="0"
              y="50"
              fill="#f5f5f5"
              fontFamily="Space Grotesk, Helvetica Neue, Arial, sans-serif"
              fontWeight="800"
              fontSize="48"
              letterSpacing="-1.5"
            >
              IMPETUS
            </text>
            {/* Futuristic outlined slashed X */}
            <path
              d="M236 16 L256 16 L269 30 L292 10 L277 33 L296 52 L276 52 L263 38 L242 57 L256 35 Z"
              fill="none"
              stroke="#f5f5f5"
              strokeWidth="4.2"
              strokeLinejoin="miter"
            />
            <path
              d="M229 63 L313 4"
              stroke="#f5f5f5"
              strokeWidth="2.6"
              strokeLinecap="round"
            />
          </svg>
        </div>

        {/* Mobile-only Hamburger Toggle */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-expanded={mobileOpen}
          aria-label={mobileOpen ? "Close team menu" : "Open team menu"}
          className="md:hidden w-10 h-10 flex items-center justify-center text-white hover:text-white/70 transition-colors cursor-pointer pointer-events-auto"
        >
          {mobileOpen ? (
            <svg
              width="22"
              height="22"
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
              width="22"
              height="22"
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

      {/* Mobile Hamburger Drawer */}
      {mobileOpen && (
        <nav
          aria-label="Mobile team categories"
          className="md:hidden bg-[#07070b]/95 backdrop-blur-xl px-4 py-4 flex flex-col gap-1 shadow-[0_20px_40px_rgba(0,0,0,0.85)] pointer-events-auto"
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
              </button>
            );
          })}
        </nav>
      )}
    </header>
  );
}
