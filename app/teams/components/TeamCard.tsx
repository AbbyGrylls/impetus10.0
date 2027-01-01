"use client";

import { useCallback, useRef, useState, type PointerEvent } from "react";
import Image, { type StaticImageData } from "next/image";
import type { TeamMember } from "../data/teamsData";
import avatar01 from "./teamImages/Screenshot 2026-12-27 202032.png";
import avatar02 from "./teamImages/Screenshot 2026-12-27 202039.png";
import avatar03 from "./teamImages/Screenshot 2026-12-27 202046.png";
import avatar04 from "./teamImages/Screenshot 2026-12-27 202059.png";

const PROTOTYPE_IMAGES: StaticImageData[] = [
  avatar01,
  avatar02,
  avatar03,
  avatar04,
];

function getPrototypeImage(name: string): StaticImageData {
  let hash = 0;
  for (let i = 0; i < name.length; i += 1) {
    hash = (hash * 31 + name.charCodeAt(i)) >>> 0;
  }
  return PROTOTYPE_IMAGES[hash % PROTOTYPE_IMAGES.length];
}

function resolveImageSrc(
  imgname?: string | StaticImageData
): string | StaticImageData | null {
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

function normalizeExternalUrl(url?: string): string | null {
  if (!url) return null;
  const trimmed = url.trim();
  if (!trimmed) return null;
  if (trimmed.startsWith("http://") || trimmed.startsWith("https://")) {
    return trimmed;
  }
  return `https://${trimmed}`;
}

function normalizePhoneHref(phone?: string): string | null {
  if (!phone) return null;
  const cleaned = phone.trim().replace(/^=/, "+").replace(/\s+/g, "");
  return cleaned ? `tel:${cleaned}` : null;
}

interface TeamCardProps {
  person: TeamMember;
}

interface CardMotion {
  rx: number;
  ry: number;
  px: number;
  py: number;
  ox: number;
  oy: number;
}

const INITIAL_MOTION: CardMotion = {
  rx: 0,
  ry: 0,
  px: 50,
  py: 50,
  ox: 0,
  oy: 0,
};

export default function TeamCard({ person }: TeamCardProps) {
  const cardRef = useRef<HTMLElement | null>(null);
  const [imgError, setImgError] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const [motion, setMotion] = useState<CardMotion>(INITIAL_MOTION);

  const resolvedSrc = resolveImageSrc(person.imgname);
  const imageSrc =
    !imgError && resolvedSrc ? resolvedSrc : getPrototypeImage(person.name);

  const instaUrl = normalizeExternalUrl(person.insta);
  const linkedInUrl = normalizeExternalUrl(person.link);
  const phoneHref = normalizePhoneHref(person.phone);

  const hasActions = Boolean(instaUrl || linkedInUrl || phoneHref);

  const handlePointerMove = useCallback((e: PointerEvent<HTMLElement>) => {
    const el = cardRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    if (!rect.width || !rect.height) return;

    const px = Math.max(
      0,
      Math.min(100, ((e.clientX - rect.left) / rect.width) * 100)
    );
    const py = Math.max(
      0,
      Math.min(100, ((e.clientY - rect.top) / rect.height) * 100)
    );
    const nx = (px - 50) / 50;
    const ny = (py - 50) / 50;

    setMotion({
      rx: -ny * 4.5,
      ry: nx * 4.5,
      px,
      py,
      ox: -nx * 7,
      oy: -ny * 7,
    });
  }, []);

  const handlePointerEnter = useCallback(() => {
    setIsHovered(true);
  }, []);

  const handlePointerLeave = useCallback(() => {
    setIsHovered(false);
    setMotion(INITIAL_MOTION);
  }, []);

  const glareBg = `radial-gradient(circle at ${motion.px}% ${motion.py}%, rgba(255, 255, 255, ${
    isHovered ? 0.18 : 0
  }) 0%, rgba(255, 255, 255, 0) 62%)`;

  return (
    <div style={{ perspective: "900px" }} className="w-full h-full">
      <article
        ref={cardRef}
        onPointerMove={handlePointerMove}
        onPointerEnter={handlePointerEnter}
        onPointerLeave={handlePointerLeave}
        style={{
          transform: isHovered
            ? `translateY(-4px) rotateX(${motion.rx.toFixed(2)}deg) rotateY(${motion.ry.toFixed(2)}deg)`
            : "translateY(0) rotateX(0deg) rotateY(0deg)",
          transition: isHovered
            ? "transform 110ms ease-out, border-color 300ms ease, box-shadow 300ms ease"
            : "transform 520ms cubic-bezier(0.16, 1, 0.3, 1), border-color 300ms ease, box-shadow 300ms ease",
        }}
        className="group w-full h-full flex flex-col bg-[#08080a] border border-white/[0.08] hover:border-white/45 hover:shadow-[0_18px_40px_rgba(0,0,0,0.75)] overflow-hidden"
      >
        <div className="relative w-full aspect-[3/4] bg-[#101014] overflow-hidden">
          <div
            className="absolute inset-0"
            style={{
              transform: isHovered
                ? `translate3d(${motion.ox.toFixed(2)}px, ${motion.oy.toFixed(2)}px, 0) scale(1.08)`
                : "translate3d(0, 0, 0) scale(1)",
              transition: isHovered
                ? "transform 120ms ease-out"
                : "transform 550ms cubic-bezier(0.16, 1, 0.3, 1)",
            }}
          >
            <Image
              src={imageSrc}
              alt={person.name}
              fill
              unoptimized
              sizes="(max-width: 640px) 48vw, (max-width: 1024px) 28vw, 18vw"
              onError={() => setImgError(true)}
              className="object-cover object-top brightness-95 contrast-105 transition-[filter] duration-300 group-hover:brightness-105 group-hover:contrast-110"
            />
          </div>

          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 transition-opacity duration-300"
            style={{ background: glareBg }}
          />
        </div>

        <div className="p-3 sm:p-3.5 flex flex-col flex-1 bg-[#08080a]">
          <h3
            title={person.name}
            className="text-[13px] sm:text-sm font-bold text-white uppercase tracking-tight truncate transition-transform duration-300 group-hover:translate-x-0.5"
          >
            {person.name}
          </h3>

          <p className="mt-0.5 font-mono text-[9.5px] uppercase tracking-[0.2em] text-white/45 truncate transition-colors duration-300 group-hover:text-white/70">
            {person.post}
          </p>

          {hasActions && (
            <div className="mt-auto pt-3 flex items-center justify-between gap-2">
              <div className="flex items-center gap-3">
                {instaUrl && (
                  <a
                    href={instaUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${person.name} Instagram`}
                    className="text-white/40 hover:text-white hover:-translate-y-0.5 transition-all duration-200"
                  >
                    <svg
                      width="14"
                      height="14"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.5"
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
                    className="text-white/40 hover:text-white hover:-translate-y-0.5 transition-all duration-200"
                  >
                    <svg
                      width="14"
                      height="14"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.5"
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
              </div>

              {phoneHref && (
                <a
                  href={phoneHref}
                  aria-label={`Call ${person.name}`}
                  className="text-white/40 hover:text-white hover:-translate-y-0.5 transition-all duration-200 ml-auto"
                >
                  <svg
                    width="14"
                    height="14"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.5"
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
      </article>
    </div>
  );
}
