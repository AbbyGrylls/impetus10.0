"use client";

import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import useIntroDone from "./useIntroDone";
import s from "./Chrome.module.css";

const LOGOS = [["SME", "/sme-logo.png"], ["IIEST Shibpur", "/iiest-logo.png"]];

export default function TopBar() {
  const path = usePathname();
  const done = useIntroDone(path);
  const bar = useRef(null);
  const show = path === "/" && done;

  // The bar is pulled up as you scroll and comes back with the landing screen
  useEffect(() => {
    if (!show) return;
    const move = () => {
      const h = bar.current.offsetHeight + 16;
      bar.current.style.translate = `0 ${-Math.min(window.scrollY, h)}px`;
      bar.current.style.visibility = window.scrollY >= h ? "hidden" : "";
    };
    move();
    window.addEventListener("scroll", move, { passive: true });
    return () => window.removeEventListener("scroll", move);
  }, [show]);

  if (!show) return null;
  return (
    <header ref={bar} className={s.top}>
      <div>
        <b>IMPETUS 10.0</b>
        <small>Department of Mechanical Engineering</small>
      </div>
      <div className={s.logos}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        {LOGOS.map(([alt, src]) => <img key={src} src={src} alt={alt} />)}
      </div>
    </header>
  );
}
