"use client";

import { useState } from "react";
import Image, { type StaticImageData } from "next/image";
import { Phone } from "lucide-react";
import type { TeamMember } from "../data/teamsData";
import page from "../../iam/iam.module.css";
import styles from "./Teams.module.css";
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

const out = { target: "_blank", rel: "noopener noreferrer" };
const icon = {
  width: 17,
  height: 17,
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.7,
  strokeLinecap: "round",
  strokeLinejoin: "round",
  "aria-hidden": true,
} as const;

export default function TeamCard({ person }: TeamCardProps) {
  const [imgError, setImgError] = useState(false);

  const resolvedSrc = resolveImageSrc(person.imgname);
  const imageSrc =
    !imgError && resolvedSrc ? resolvedSrc : getPrototypeImage(person.name);

  const instaUrl = normalizeExternalUrl(person.insta);
  const linkedInUrl = normalizeExternalUrl(person.link);
  const phoneHref = normalizePhoneHref(person.phone);

  return (
    <li className={`${styles.card} ${page.rise}`}>
      <div className={styles.photo}>
        <Image
          src={imageSrc}
          alt={person.name}
          fill
          unoptimized
          sizes="(max-width: 767px) 50vw, 25vw"
          onError={() => setImgError(true)}
        />
      </div>
      <h3>{person.name}</h3>
      <p>{person.post}</p>
      <div className={styles.links}>
        {instaUrl && (
          <a href={instaUrl} {...out} aria-label={`${person.name} Instagram`}>
            <svg {...icon}>
              <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
              <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
              <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
            </svg>
          </a>
        )}
        {linkedInUrl && (
          <a href={linkedInUrl} {...out} aria-label={`${person.name} LinkedIn`}>
            <svg {...icon}>
              <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
              <rect width="4" height="12" x="2" y="9" />
              <circle cx="4" cy="4" r="2" />
            </svg>
          </a>
        )}
        {phoneHref && (
          <a href={phoneHref} aria-label={`Call ${person.name}`}>
            <Phone size={17} strokeWidth={1.7} aria-hidden="true" />
          </a>
        )}
      </div>
    </li>
  );
}
