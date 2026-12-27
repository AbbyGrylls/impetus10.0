"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import styles from "./Teams.module.css";

const TILT_STRENGTH = 2;
const HOLO_OPACITY = 0.05;
const GLARE_OPACITY = 0.4;
const PARALLAX_FACTOR = 1;

function getInitials(name) {
  const parts = name
    .replace(/\(.*?\)/g, "")
    .trim()
    .split(/\s+/)
    .filter(Boolean);
  if (parts.length === 0) return "?";
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return `${parts[0][0]}${parts[parts.length - 1][0]}`.toUpperCase();
}

function resolveImageSrc(imgname) {
  if (!imgname) return null;
  if (typeof imgname !== "string") return imgname;

  const trimmed = imgname.trim();
  if (!trimmed) return null;

  if (
    trimmed.startsWith("/") ||
    trimmed.startsWith("http://") ||
    trimmed.startsWith("https://") ||
    trimmed.startsWith("data:")
  ) {
    return trimmed;
  }

  return `/images/${trimmed}`;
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

export default function TeamCard({
  person,
  tier = "executive",
  index = 0,
}) {
  const cardRef = useRef(null);
  const [imgError, setImgError] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const [tilt, setTilt] = useState({
    rotateX: 0,
    rotateY: 0,
    pointerX: 50,
    pointerY: 50,
    offsetX: 0,
    offsetY: 0,
  });

  const imageSrc = resolveImageSrc(person.imgname);
  const showImage = Boolean(imageSrc) && !imgError;

  const instaUrl = normalizeExternalUrl(person.insta);
  const linkedInUrl = normalizeExternalUrl(person.link);
  const phoneHref = normalizePhoneHref(person.phone);

  const applyTiltFromPercent = useCallback((pctX, pctY) => {
    const clampedX = Math.max(0, Math.min(100, pctX));
    const clampedY = Math.max(0, Math.min(100, pctY));
    const normX = (clampedX - 50) / 50;
    const normY = (clampedY - 50) / 50;
    const maxDeg = TILT_STRENGTH * 4;

    setTilt({
      rotateX: -normY * maxDeg,
      rotateY: normX * maxDeg,
      pointerX: clampedX,
      pointerY: clampedY,
      offsetX: normX * 6 * PARALLAX_FACTOR,
      offsetY: normY * 6 * PARALLAX_FACTOR,
    });
  }, []);

  const handlePointerMove = useCallback(
    (e) => {
      const el = cardRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      const pctX = ((e.clientX - rect.left) / rect.width) * 100;
      const pctY = ((e.clientY - rect.top) / rect.height) * 100;
      applyTiltFromPercent(pctX, pctY);
    },
    [applyTiltFromPercent]
  );

  const handlePointerEnter = useCallback(() => {
    setIsHovered(true);
  }, []);

  const handlePointerLeave = useCallback(() => {
    setIsHovered(false);
    setTilt({
      rotateX: 0,
      rotateY: 0,
      pointerX: 50,
      pointerY: 50,
      offsetX: 0,
      offsetY: 0,
    });
  }, []);

  useEffect(() => {
    if (typeof window === "undefined" || !("DeviceOrientationEvent" in window)) {
      return undefined;
    }

    const handleOrientation = (event) => {
      if (event.gamma === null || event.beta === null) return;
      const pctX = ((Math.max(-30, Math.min(30, event.gamma)) + 30) / 60) * 100;
      const pctY =
        ((Math.max(-30, Math.min(30, event.beta - 35)) + 30) / 60) * 100;
      applyTiltFromPercent(pctX, pctY);
    };

    window.addEventListener("deviceorientation", handleOrientation, true);
    return () => {
      window.removeEventListener("deviceorientation", handleOrientation, true);
    };
  }, [applyTiltFromPercent]);

  const sizeClass =
    tier === "coordinator"
      ? "max-w-[276px]"
      : tier === "lead"
        ? "max-w-[264px]"
        : "max-w-[252px]";

  const glareBg = `radial-gradient(circle at ${tilt.pointerX}% ${tilt.pointerY}%, rgba(255, 255, 255, ${
    isHovered ? GLARE_OPACITY * 0.45 : 0
  }) 0%, rgba(255, 255, 255, 0) 62%)`;

  const holoBg = `linear-gradient(${115 + tilt.rotateY * 4}deg, transparent 25%, rgba(255, 255, 255, ${
    isHovered ? HOLO_OPACITY * 2.4 : HOLO_OPACITY
  }) 50%, transparent 75%)`;

  return (
    <div
      style={{ animationDelay: `${Math.min(index * 45, 320)}ms` }}
      className={`${styles.cardReveal} ${styles.profileCardWrapper} w-full ${sizeClass} mx-auto`}
    >
      <article
        ref={cardRef}
        onPointerMove={handlePointerMove}
        onPointerEnter={handlePointerEnter}
        onPointerLeave={handlePointerLeave}
        style={{
          transform: `rotateX(${tilt.rotateX.toFixed(2)}deg) rotateY(${tilt.rotateY.toFixed(2)}deg)`,
          transition: isHovered
            ? "transform 0.08s ease-out"
            : "transform 0.45s cubic-bezier(0.22, 1, 0.36, 1)",
        }}
        className={`${styles.profileCard} group relative w-full aspect-[4/5] bg-[#0b0b0b] overflow-hidden shadow-[0_22px_55px_rgba(0,0,0,0.9)]`}
      >
        {/* Background Portrait with Parallax */}
        <div
          className="absolute inset-0 overflow-hidden bg-[#0e0e0e]"
          style={{
            transform: `translate3d(${(-tilt.offsetX).toFixed(2)}px, ${(-tilt.offsetY).toFixed(2)}px, 0) scale(1.07)`,
            transition: isHovered
              ? "transform 0.1s ease-out"
              : "transform 0.45s cubic-bezier(0.22, 1, 0.36, 1)",
          }}
        >
          {showImage && imageSrc ? (
            <Image
              src={imageSrc}
              alt={person.name}
              fill
              unoptimized
              sizes="(max-width: 640px) 276px, 276px"
              onError={() => setImgError(true)}
              className="object-cover object-top grayscale contrast-115 transition-all duration-700 group-hover:grayscale-0"
            />
          ) : (
            <div className="absolute inset-0 flex items-center justify-center bg-[#0c0c0c]">
              <span className="font-mono text-2xl tracking-widest text-white/70">
                {getInitials(person.name)}
              </span>
            </div>
          )}
        </div>

        {/* Contrast Gradient */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-b from-black/75 via-transparent to-black/90"
        />

        {/* Monochrome Holo Sheen (holo=0.05) */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{ background: holoBg }}
        />

        {/* Radial Glare Spotlight (glare=0.4) */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{ background: glareBg }}
        />

        {/* Top Identity Header (Borderless) */}
        <div
          className="relative z-10 px-4 pt-5 text-center"
          style={{
            transform: `translate3d(${(tilt.offsetX * 0.35).toFixed(2)}px, ${(tilt.offsetY * 0.35).toFixed(2)}px, 22px)`,
          }}
        >
          <h3
            title={person.name}
            className="text-base font-bold text-white uppercase tracking-tight truncate drop-shadow-[0_2px_10px_rgba(0,0,0,0.9)]"
          >
            {person.name}
          </h3>
          <p className="mt-0.5 font-mono text-[10px] uppercase tracking-[0.22em] text-white/65">
            {person.post}
          </p>
        </div>

        {/* Bottom Borderless Frosted Glass Bar */}
        <div
          className={`${styles.profileGlassBar} absolute bottom-3 left-3 right-3 z-10 rounded-[6px] bg-white/[0.08] backdrop-blur-md px-3 py-2 flex items-center justify-between gap-2`}
        >
          <div className="flex items-center gap-2.5 min-w-0">
            <div className="relative w-7 h-7 rounded-[6px] overflow-hidden bg-black/60 shrink-0 flex items-center justify-center">
              {showImage && imageSrc ? (
                <Image
                  src={imageSrc}
                  alt=""
                  fill
                  unoptimized
                  sizes="28px"
                  className="object-cover object-top grayscale"
                />
              ) : (
                <span className="font-mono text-[10px] text-white/80">
                  {getInitials(person.name)}
                </span>
              )}
            </div>

            <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-white/85 truncate">
              {person.post}
            </span>
          </div>

          <div className="flex items-center gap-1 shrink-0">
            {instaUrl && (
              <a
                href={instaUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${person.name} Instagram`}
                className="w-7 h-7 rounded-[6px] bg-white/10 flex items-center justify-center text-white/80 hover:text-black hover:bg-white transition-all duration-200"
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
                  <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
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
                aria-label={`${person.name} LinkedIn`}
                className="w-7 h-7 rounded-[6px] bg-white/10 flex items-center justify-center text-white/80 hover:text-black hover:bg-white transition-all duration-200"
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
                aria-label={`Call ${person.name}`}
                className="w-7 h-7 rounded-[6px] bg-white/10 flex items-center justify-center text-white/80 hover:text-black hover:bg-white transition-all duration-200"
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
        </div>
      </article>
    </div>
  );
}
