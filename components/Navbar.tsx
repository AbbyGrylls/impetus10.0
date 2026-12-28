"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { Bell, Home, Calendar, User, MoreHorizontal } from "lucide-react";
import { GRAYSCALE_PALETTES } from "@/grayscalePalettes";

export default function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [alertCount] = useState(2);

  const closeMenu = () => setIsMenuOpen(false);
  const toggleMenu = () => setIsMenuOpen((prev) => !prev);

  // Light/paper-friendly monochrome palette (dark ink borders & text for high contrast)
  const palette = GRAYSCALE_PALETTES.stoneDeep;
  const inkPalette = GRAYSCALE_PALETTES.black;

  const mobileIconPillStyle = `
    h-14 w-14 bg-white/25 backdrop-blur-xl border ${palette.border} ${palette.hover}
    shadow-lg rounded-full flex items-center justify-center
    transition-all duration-300 hover:bg-white/40 active:scale-95
  `;

  const navLinks = [
    { name: "Home", href: "/", icon: Home },
    { name: "About", href: "/about", icon: null },
    { name: "Events", href: "/events", icon: Calendar },
    { name: "Sponsors", href: "/sponsors", icon: null },
    { name: "Teams", href: "/teams", icon: null },
    { name: "Gallery", href: "/gallery", icon: null },
    { name: "IAM", href: "/IAM", icon: User },
    // { name: "Alerts", href: "/feed", icon: Bell },
  ];

  const visibleTabNames = ["Home", "Events", "Alerts", "IAM"];

  const mobileBottomTabs = navLinks.filter((link) =>
    visibleTabNames.includes(link.name)
  );

  const mobileMoreLinks = navLinks.filter(
    (link) => !visibleTabNames.includes(link.name)
  );

  return (
    <>
      {/* ================= DESKTOP NAVBAR ================= */}
      <nav
        className={`
          h-15 bg-white/25 backdrop-blur-xl border ${palette.border} ${palette.hover}
          shadow-xl fixed top-4 left-4 right-4 md:left-16 md:right-16 z-50
          rounded-full hidden md:flex items-center justify-between px-6
          transition-all duration-300 hover:bg-white/40 font-roboto
        `}
      >
        <Link href="/" className="flex items-center gap-3" onClick={closeMenu}>
          <div className="relative h-14 w-14 ml-8">
            <Image
              src="/impetusLogo.png"
              alt="Impetus Logo"
              fill
              className="object-contain"
              priority
            />
          </div>
        </Link>

        <div
          className={`flex gap-9 text-[17px] items-center mr-8 font-display ${GRAYSCALE_PALETTES.neutralDeep.text}`}
        >
          {navLinks.map((link) => {
            if (link.name === "Alerts") {
              return (
                <div key={link.name} className="relative group">
                  <Link
                    href={link.href}
                    className={`relative ${inkPalette.hoverText} transition-colors flex items-center`}
                  >
                    ALERTS
                    {alertCount > 0 && (
                      <span className="absolute -top-2 -right-3 bg-neutral-900 text-white text-[10px] font-bold px-1.5 py-0.5 rounded-full shadow-md">
                        {alertCount}
                      </span>
                    )}
                  </Link>
                  {alertCount > 0 && (
                    <span className="pointer-events-none absolute left-1/2 -translate-x-1/2 top-8 bg-neutral-950/95 text-neutral-100 text-[12px] px-3 py-1.5 rounded-md opacity-0 group-hover:opacity-100 transition-opacity duration-200 whitespace-nowrap z-50 shadow-lg">
                      Registrations closing soon
                    </span>
                  )}
                </div>
              );
            }

            return (
              <Link
                key={link.name}
                href={link.href}
                className={`
                  relative py-1 transition-colors duration-200
                  ${palette.text} ${inkPalette.hoverText}
                  after:content-[''] after:absolute after:left-0 after:bottom-0 after:h-[1.5px]
                  after:w-0 after:bg-neutral-900 after:transition-all after:duration-300 hover:after:w-full
                `}
              >
                {link.name}
              </Link>
            );
          })}
        </div>
      </nav>

      {/* ================= MOBILE ================= */}
      <Link
        href="/"
        onClick={closeMenu}
        className={`${mobileIconPillStyle} fixed top-4 left-4 z-50 md:hidden`}
      >
        <Image src="/impetusLogo.png" alt="Logo" width={32} height={32} priority />
      </Link>

      {/* Small Bottom-Right Menu Container */}
      {isMenuOpen && (
        <div
          className={`
            md:hidden fixed bottom-24 right-4 z-50
            w-44 py-4 bg-white/40 backdrop-blur-xl border ${palette.border}
            shadow-2xl rounded-2xl flex flex-col items-center gap-3
            animate-in slide-in-from-bottom-5 fade-in duration-200
          `}
        >
          {mobileMoreLinks.map((link) => (
            <Link
              key={link.name}
              href={link.href}
              onClick={closeMenu}
              className={`
                w-full text-center py-1 text-base font-medium tracking-wide rounded-lg
                ${GRAYSCALE_PALETTES.neutralDeep.text} ${inkPalette.hoverText}
                hover:bg-neutral-900/5 transition-colors
              `}
            >
              {link.name}
            </Link>
          ))}
        </div>
      )}

      {/* Bottom Tab Bar */}
      <div
        className={`
          md:hidden fixed bottom-6 left-4 right-4 z-50 h-16
          bg-white/25 backdrop-blur-xl border ${palette.border} ${palette.hover}
          shadow-2xl rounded-2xl flex items-center justify-between px-4
          transition-all duration-300
        `}
      >
        {mobileBottomTabs.map((link) => {
          const IconComponent = link.icon;

          return (
            <Link
              key={link.name}
              href={link.href}
              onClick={closeMenu}
              className={`
                flex flex-col items-center justify-center w-full h-full gap-1 rounded-xl
                transition-colors duration-200 hover:bg-neutral-900/5
                ${palette.text} ${inkPalette.hoverText}
              `}
            >
              <div className="relative">
                {IconComponent && <IconComponent className="w-5 h-5" />}

                {link.name === "Alerts" && alertCount > 0 && (
                  <span className="absolute -top-1.5 -right-1.5 bg-neutral-900 text-white text-[9px] w-3.5 h-3.5 rounded-full flex items-center justify-center font-bold">
                    {alertCount}
                  </span>
                )}
              </div>
              <span className="text-[9px] uppercase tracking-wider font-semibold">
                {link.name}
              </span>
            </Link>
          );
        })}

        <button
          type="button"
          onClick={toggleMenu}
          className={`
            flex flex-col items-center justify-center w-full h-full gap-1 rounded-xl
            transition-colors duration-200 hover:bg-neutral-900/5
            ${isMenuOpen ? `font-semibold ${inkPalette.text}` : `${palette.text} ${inkPalette.hoverText}`}
          `}
        >
          <MoreHorizontal className="w-6 h-6" />
          <span className="text-[9px] uppercase tracking-wider font-semibold">
            More
          </span>
        </button>
      </div>
    </>
  );
}