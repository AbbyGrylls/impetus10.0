"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { Inter, League_Gothic } from "next/font/google";
import { Camera, ChevronLeft, ChevronRight, X } from "lucide-react";
import type { Album } from "./albums";
import s from "./Gallery.module.css";

const gothic = League_Gothic({ subsets: ["latin"] });
const sans = Inter({ subsets: ["latin"] });

// The wall is built from blocks of seven that fill 4 columns x 3 rows exactly.
// Every second block is mirrored, and the last photos get a block that leaves no holes.
const BLOCKS = [
  ["big", "", "tall", "", "", "wide", ""],
  ["tall", "", "big", "", "", "wide", ""],
];
const ENDINGS = [[], ["full"], ["wide", "wide"], ["wide", "", ""], ["", "", "", ""], ["big", "", "", "", ""], ["wide", "wide", "", "", "", ""]];

function shape(i: number, total: number) {
  const block = Math.floor(i / 7);
  const inBlock = i % 7;
  const left = total - block * 7;
  const desktop = left < 7 ? ENDINGS[left][inBlock] : BLOCKS[block % 2][inBlock];
  // Phones have two columns: an odd group starts with one large photo
  const lead = inBlock === 0 && Math.min(left, 7) % 2 === 1;
  return `${desktop ? s[desktop] : ""} ${lead ? s.lead : ""}`;
}

export default function GalleryView({ albums }: { albums: Album[] }) {
  const [open, setOpen] = useState<{ album: number; photo: number } | null>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  const total = albums.reduce((sum, a) => sum + a.photos.length, 0);
  const shown = open && albums[open.album];
  const photo = shown && shown.photos[open.photo];

  const move = (by: number) => setOpen((o) => {
    if (!o) return o;
    const n = albums[o.album].photos.length;
    return { ...o, photo: (o.photo + by + n) % n };
  });

  const isOpen = open !== null;
  useEffect(() => {
    if (!isOpen) return;
    const box = dialog.current;
    box?.showModal();
    document.documentElement.style.overflow = "hidden";
    return () => {
      box?.close();
      document.documentElement.style.overflow = "";
    };
  }, [isOpen]);

  return (
    <main className={`${s.page} ${sans.className}`}>
      <header className={s.header}>
        <div>
          <h1 className={gothic.className}>Gallery<i>.</i></h1>
          <p>Machines, people and late nights from past editions of IMPETUS.</p>
        </div>
        <nav aria-label="Albums">
          {albums.map((a) => (
            <a key={a.id} href={`#${a.id}`}>{a.title}<span>{a.photos.length || "Soon"}</span></a>
          ))}
        </nav>
      </header>

      {albums.map((a, album) => (
        <section key={a.id} id={a.id} className={s.album} aria-labelledby={`${a.id}-title`}>
          <div className={s.title}>
            <h2 id={`${a.id}-title`} className={gothic.className}>{a.title}</h2>
            <p>{a.photos.length ? `${a.photos.length} ${a.photos.length === 1 ? "photo" : "photos"}` : "Photos coming soon"}</p>
          </div>
          <div className={s.wall}>
            {a.photos.length
              ? a.photos.map((p, i) => (
                <button key={p.src} className={`${s.frame} ${shape(i, a.photos.length)}`} aria-label={`Open ${p.alt}`} onClick={() => setOpen({ album, photo: i })}>
                  <Image src={p.src} alt={p.alt} fill sizes="(max-width: 767px) 100vw, 50vw" />
                </button>
              ))
              : BLOCKS[album % 2].map((_, i) => (
                <div key={i} className={`${s.frame} ${s.empty} ${shape(i + (album % 2) * 7, 14)}`} aria-hidden="true"><Camera size={26} strokeWidth={1.4} /></div>
              ))}
          </div>
        </section>
      ))}

      {total > 0 && (
        <dialog
          ref={dialog}
          className={s.viewer}
          aria-label="Photo viewer"
          onClose={() => setOpen(null)}
          onClick={(e) => e.target === e.currentTarget && setOpen(null)}
          onKeyDown={(e) => {
            if (e.key === "ArrowRight") move(1);
            if (e.key === "ArrowLeft") move(-1);
          }}
        >
          {shown && photo && (
            <>
              <div className={s.stage}>
                <Image key={photo.src} src={photo.src} alt={photo.alt} fill sizes="100vw" />
              </div>
              <div className={s.bar}>
                <p aria-live="polite"><b>{photo.alt}</b><span>{shown.title} · {open.photo + 1} of {shown.photos.length}</span></p>
                {shown.photos.length > 1 && (
                  <>
                    <button aria-label="Previous photo" onClick={() => move(-1)}><ChevronLeft /></button>
                    <button aria-label="Next photo" onClick={() => move(1)}><ChevronRight /></button>
                  </>
                )}
                <button aria-label="Close" onClick={() => setOpen(null)}><X /></button>
              </div>
            </>
          )}
        </dialog>
      )}
    </main>
  );
}
