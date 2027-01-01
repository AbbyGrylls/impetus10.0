"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { League_Gothic, Inter } from "next/font/google";
import s from "./BentoStory.module.css";

const gothic = League_Gothic({ subsets: ["latin"] });
const sans = Inter({ subsets: ["latin"] });
const out = { target: "_blank", rel: "noreferrer" };

// Pages that exist on the 9.0 site. Aftermovie has no real link yet: paste it here.
const SITE = "https://www.theimpetus.site";
const LINKS = {
  college: "https://www.iiests.ac.in/",
  aftermovie: "",
  gallery: `${SITE}/gallery`,
  sme: `${SITE}/about`,
  iam: `${SITE}/IAM`,
  collaborate: `${SITE}/sponsors`,
};
const SLIDES = ["cad", "deathrace", "heato", "scrap", "iam1", "impetus", "inaug", "iq", "valo"]
  .map((n) => `/highlights/${n}.webp`);
const IMAGES = { tower: "/clock-tower.jpg", sme: "/sme-logo-white.png", iam: "/highlights/iampanel.webp" };

const Photo = ({ src, className = "" }) => (
  <div className={`${s.photo} ${className}`} style={{ backgroundImage: `url(${src})` }} aria-hidden="true" />
);

function Slideshow() {
  const [i, setI] = useState(0);
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = setTimeout(() => setI((i + 1) % SLIDES.length), 3500);
    return () => clearTimeout(id);
  }, [i]);
  const n = SLIDES.length;
  return (
    <>
      {[(i + n - 1) % n, i, (i + 1) % n].map((k) => (
        <Photo key={SLIDES[k]} src={SLIDES[k]} className={k === i ? s.shown : s.hidden} />
      ))}
      <div className={s.bars}>
        {SLIDES.map((src, k) => (
          <button key={src} aria-label={`Show picture ${k + 1}`} aria-current={k === i} onClick={() => setI(k)} />
        ))}
      </div>
    </>
  );
}

// The whole tile is clickable through its link
const More = ({ href, children }) => <a className={s.more} href={href} {...out}>{children} <span>↗</span></a>;

export default function BentoStory({ hero }) {
  const root = useRef(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const el = root.current;
    const page = document.documentElement;
    let ctx, seen;

    history.scrollRestoration = "manual";
    window.scrollTo(0, 0);
    page.style.overflow = "hidden"; // locked until the intro finishes

    const start = () => {
      if (ctx || !el.querySelector("[data-done]")) return;
      page.style.overflow = "";

      // Tiles rise into place the first time they are seen
      seen = new IntersectionObserver(
        (entries) => entries.forEach((e) => e.isIntersecting && e.target.setAttribute("data-in", "")),
        { threshold: 0.15 });
      el.querySelectorAll("[data-tile]").forEach((t) => seen.observe(t));

      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
      // The hero sinks back while the grid slides over it
      ctx = gsap.context(() => {
        gsap.to("[data-hero]", {
          scale: 0.9, opacity: 0.35, borderRadius: 32, ease: "none",
          scrollTrigger: { trigger: "[data-sheet]", start: "top bottom", end: "top top", scrub: true },
        });
      }, el);
    };

    const observer = new MutationObserver(start);
    observer.observe(el, { subtree: true, attributes: true, attributeFilter: ["data-done"] });
    start();

    return () => {
      observer.disconnect();
      seen?.disconnect();
      ctx?.revert();
      page.style.overflow = "";
    };
  }, []);

  return (
    <div ref={root} className={`${s.root} ${sans.className}`}>
      <div className={s.stage}>
        <div data-hero className={s.hero}>{hero}</div>
      </div>

      <section data-sheet className={s.sheet}>
        <header className={s.header}>
          <h2 className={gothic.className}>Momentum in motion<i>.</i></h2>
          <dl>
            {[["1856", "Institute"], ["1921", "Department"], ["10th", "Edition"]].map(([value, label]) => (
              <div key={label}><dt className={gothic.className}>{value}</dt><dd>{label}</dd></div>
            ))}
          </dl>
        </header>

        <div className={s.grid}>
          <article data-tile className={`${s.tile} ${s.banner}`}>
            <Slideshow />
            <div className={s.info}>
              <p className={s.tag}>A look back</p>
              <h3 className={`${s.big} ${gothic.className}`}>IMPETUS 9.0</h3>
              <More href={LINKS.gallery}>Open the gallery</More>
            </div>
            {LINKS.aftermovie && <a className={s.watch} href={LINKS.aftermovie} {...out}>▶ Watch aftermovie</a>}
          </article>

          <article data-tile className={`${s.tile} ${s.tower}`}>
            <Photo src={IMAGES.tower} />
            <div className={s.info}>
              <p className={s.tag}>Est. 1856</p>
              <h3>IIEST, Shibpur</h3>
              <p>India’s second oldest engineering college, now an Institute of National Importance.</p>
              <More href={LINKS.college}>Official website</More>
            </div>
          </article>

          <article data-tile className={`${s.tile} ${s.sme}`}>
            <Photo src={IMAGES.sme} className={s.logo} />
            <div className={s.info}>
              <h3>Society of Mechanical Engineers</h3>
              <More href={LINKS.sme}>About us</More>
            </div>
          </article>

          <article data-tile className={`${s.tile} ${s.iam}`}>
            <Photo src={IMAGES.iam} />
            <div className={s.info}>
              <p className={s.tag}>Flagship event</p>
              <h3>Industry Academia Meet</h3>
              <More href={LINKS.iam}>Visit IAM</More>
            </div>
          </article>

          <a data-tile className={`${s.tile} ${s.collab}`} href={LINKS.collaborate} {...out}>
            <p className={s.invite}>Sponsorship is open</p>
            <span className={gothic.className}>Put your brand in front of 3,000+ engineers</span>
            <p className={s.perks}>Meet talent · Showcase products · Back student innovation</p>
            <b>Become a sponsor ↗</b>
          </a>
        </div>
      </section>
    </div>
  );
}
