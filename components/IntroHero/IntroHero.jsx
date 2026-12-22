"use client";

import { useEffect, useLayoutEffect, useRef } from "react";
import gsap from "gsap";
import { Anton } from "next/font/google";
import ArchiveBackground from "../ArchiveBackground/ArchiveBackground";
import styles from "./IntroHero.module.css";

const anton = Anton({ subsets: ["latin"], weight: "400" });
const useIsoLayoutEffect = typeof window === "undefined" ? useEffect : useLayoutEffect;
const SEEN = "impetusx-intro-seen";

// To use a real photo or poster, add image: "/editions/1.jpg" (a file in public/).
const PAGES = [
  ["I", "It Begins"],
  ["II", "The Doors Open Again"],
  ["III", "Ideas Take Shape"],
  ["IV", "The Machines Take the Floor"],
  ["V", "Halfway to a Decade"],
  ["VI", "Built by Students"],
  ["VII", "The Workshop Never Sleeps"],
  ["VIII", "A Tradition in Motion"],
  ["IX", "One Short of Ten"],
].map(([numeral, headline]) => ({ numeral, headline, image: null }));

// Seconds at which each page lands: slow at first, then faster.
const LAND = [0.2, 0.75, 1.15, 1.45, 1.67, 1.84, 1.97, 2.07, 2.16];
const TILT = [-3, 2.2, -1.4, 3, -2.5, 1.2, -3.2, 2.6, -0.8];

function Drawing({ kind }) {
  return (
    <svg className={styles.drawing} viewBox="0 0 200 100" aria-hidden="true">
      {kind === 0 && (
        <>
          <circle cx="75" cy="50" r="34" strokeWidth="9" strokeDasharray="7 6.35" />
          <circle cx="75" cy="50" r="29" />
          <circle cx="75" cy="50" r="8" />
          <circle cx="135" cy="50" r="21" strokeWidth="8" strokeDasharray="6 5" />
          <circle cx="135" cy="50" r="5" />
        </>
      )}
      {kind === 1 && (
        <>
          <path d="M30 80L60 30L140 20L165 80M20 80H180M60 30L110 70L140 20" />
          {[[30, 80], [60, 30], [140, 20], [165, 80], [110, 70]].map(([x, y]) => (
            <circle key={x} cx={x} cy={y} r="5" />
          ))}
        </>
      )}
      {kind === 2 && (
        <>
          <circle cx="100" cy="50" r="42" />
          <circle cx="100" cy="50" r="9" />
          {[0, 45, 90, 135, 180, 225, 270, 315].map((angle) => (
            <path key={angle} d="M100 41Q122 26 112 12" transform={`rotate(${angle} 100 50)`} />
          ))}
        </>
      )}
    </svg>
  );
}

export default function IntroHero({ children }) {
  const root = useRef(null);
  const timeline = useRef(null);

  useIsoLayoutEffect(() => {
    // Every CSS animation in the newspaper: columns, jitter and grain.
    const moving = root.current.getAnimations({ subtree: true });
    const freeze = () => moving.forEach((m) => m.pause());
    const resume = () => moving.forEach((m) => m.play());

    let seen = false;
    try {
      seen = sessionStorage.getItem(SEEN) === "1";
    } catch {}
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const ctx = gsap.context((self) => {
      const q = self.selector;
      const tl = gsap.timeline({
        onComplete: () => {
          if (!still) resume();
          gsap.set(q("[data-skip]"), { display: "none" });
          try {
            sessionStorage.setItem(SEEN, "1");
          } catch {}
        },
      });
      timeline.current = tl;
      gsap.set(q("[data-details]"), { autoAlpha: 0 });

      tl.to(q("[data-cover]"), { autoAlpha: 0, duration: 0.35 }, 0);

      // The editions pile up
      q("[data-page]").forEach((page, i) => {
        tl.fromTo(
          page,
          { autoAlpha: 0, scale: 1.08, rotation: TILT[i] * 1.8, y: -24 },
          {
            autoAlpha: 1,
            scale: 1,
            rotation: TILT[i],
            y: 0,
            duration: Math.max(0.09, 0.35 - i * 0.035),
            ease: "power2.out",
          },
          LAND[i]
        );
      });

      // Everything stops, then the pile falls away
      tl.call(freeze, [], 2.4)
        .to(q("[data-pile]"), { y: 60, scale: 0.94, autoAlpha: 0, duration: 0.3, ease: "power2.in" }, 2.75)
        .to(q("[data-dim]"), { autoAlpha: 0, duration: 0.5 }, 3.4);

      // X presses into the centre, then IMPETUS slides out from behind it
      const centreX = () => {
        const clip = q("[data-clip]")[0];
        const gap = parseFloat(getComputedStyle(q("[data-x]")[0]).marginLeft);
        return -(clip.offsetWidth + gap) / 2;
      };
      tl.from(q("[data-patch]"), { autoAlpha: 0, duration: 0.4 }, 2.9)
        .from(q("[data-x]"), { autoAlpha: 0, scale: 1.15, duration: 0.4, ease: "power2.out" }, 3.0)
        .fromTo(
          q("[data-title]"),
          { x: centreX },
          { x: 0, duration: 0.6, ease: "power3.inOut", immediateRender: true },
          3.45
        )
        .from(q("[data-word]"), { xPercent: 101, duration: 0.6, ease: "power3.inOut" }, 3.45)
        .call(resume, [], 3.8)
        .to(q("[data-details]"), { autoAlpha: 1, duration: 0.5 }, 3.9);

      if (seen || still) tl.progress(1);
    }, root);

    return () => {
      ctx.revert();
      resume();
    };
  }, []);

  return (
    <section ref={root} className={styles.hero}>
      <div data-stage className={styles.stage}>
        <div data-paper className={styles.paper}>
          <ArchiveBackground />
        </div>
        <div data-dim className={styles.dim} />
        <div data-pile className={styles.pile} aria-hidden="true">
          {PAGES.map((page, i) => (
            <article key={page.numeral} data-page className={styles.page}>
              <p className={`${styles.masthead} ${anton.className}`}>IMPETUS</p>
              <p className={styles.numeral}>{page.numeral}</p>
              <h2 className={styles.headline}>{page.headline}</h2>
              {page.image ? (
                <img className={styles.photo} src={page.image} alt="" />
              ) : (
                <Drawing kind={i % 3} />
              )}
              <p className={styles.caption}>Edition {page.numeral}</p>
            </article>
          ))}
        </div>
        <div className={styles.front}>
          <div data-patch className={styles.patch} />
          <h1 data-title className={`${styles.title} ${anton.className}`} aria-label="IMPETUS X">
            <span data-clip className={styles.clip} aria-hidden="true">
              <span data-word className={styles.word}>IMPETUS</span>
            </span>
            {/* Original X: one solid blade crossed by two split bars */}
            <svg data-x className={styles.x} viewBox="0 0 150 100" aria-hidden="true">
              <path d="M4 0H42L116 100H78Z" />
              <path d="M40.4 68H51.4L13 100H2ZM122 0H133L91 35H80Z" />
              <path d="M47.8 76H58.8L30 100H19ZM139 0H150L97.2 44H86.2Z" />
            </svg>
          </h1>
          <div data-details>
            <p className={`${styles.edition} ${anton.className}`}>10th Edition</p>
            <p className={styles.dept}>Mechanical Engineering Department, IIEST Shibpur</p>
            {children}
          </div>
        </div>
      </div>
      <div data-cover className={styles.cover} />
      <button data-skip className={styles.skip} onClick={() => timeline.current?.progress(1)}>
        Skip intro
      </button>
    </section>
  );
}
