"use client";

import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import { League_Gothic, Inter } from "next/font/google";
import useIntroDone from "./useIntroDone";
import s from "./Chrome.module.css";

const gothic = League_Gothic({ subsets: ["latin"] });
const sans = Inter({ subsets: ["latin"] });
const LOGOS = [["IIEST Shibpur", "/logos/iiest.webp"], ["Society of Mechanical Engineers", "/logos/sme.webp"], ["IMPETUS", "/logos/impetus.webp"]];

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
    <header ref={bar} className={`${s.top} ${sans.className}`}>
      <div className={s.brand}>
        <b className={gothic.className}>IMPETUS <i>10.0</i></b>
        <p><span>Department of Mechanical Engineering</span><span>IIEST Shibpur</span></p>
      </div>
      <div className={s.logos}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        {LOGOS.map(([alt, src]) => <img key={src} src={src} alt={alt} />)}
      </div>
    </header>
  );
}
