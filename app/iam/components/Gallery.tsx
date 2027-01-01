"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { gothic } from "../../components/shared/fonts";
import { PHOTOS } from "../data";
import page from "../iam.module.css";
import s from "./Gallery.module.css";

// A strip you can swipe, scroll or move with the arrows
export default function Gallery() {
  const strip = useRef<HTMLUListElement>(null);
  const [at, setAt] = useState(0);

  const show = (i: number) => {
    const el = strip.current;
    const slide = el?.children[(i + PHOTOS.length) % PHOTOS.length] as HTMLElement | undefined;
    if (!el || !slide) return;
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    el.scrollTo({ left: slide.offsetLeft - (el.clientWidth - slide.offsetWidth) / 2, behavior: still ? "auto" : "smooth" });
  };

  // The current photo is the one nearest the middle
  const track = () => {
    const el = strip.current;
    if (!el) return;
    const middle = el.scrollLeft + el.clientWidth / 2;
    const gaps = ([...el.children] as HTMLElement[]).map((c) => Math.abs(c.offsetLeft + c.offsetWidth / 2 - middle));
    setAt(gaps.indexOf(Math.min(...gaps)));
  };

  return (
    <section className={`${page.section} ${s.band}`} aria-labelledby="iam-gallery">
      <header className={page.header}>
        <h2 id="iam-gallery" className={gothic.className}>From past meets<i>.</i></h2>
        <div className={s.controls}>
          <button aria-label="Previous photo" onClick={() => show(at - 1)}><ChevronLeft /></button>
          <button aria-label="Next photo" onClick={() => show(at + 1)}><ChevronRight /></button>
        </div>
      </header>
      <ul ref={strip} className={s.strip} onScroll={track} tabIndex={0} aria-label="Photos">
        {PHOTOS.map(({ src, alt }, i) => (
          <li key={src} data-current={i === at}>
            <Image src={src} alt={alt} fill sizes="(max-width: 1100px) 100vw, 960px" />
          </li>
        ))}
      </ul>
      <p className={s.caption} aria-live="polite"><span>{PHOTOS[at].alt}</span><span>{at + 1} of {PHOTOS.length}</span></p>
    </section>
  );
}
