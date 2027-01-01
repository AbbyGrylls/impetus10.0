"use client";

import { useEffect } from "react";
import gsap from "gsap";
import { editions } from "./editions";
import { SPEED, THROW, FLIGHT, FROM, TILT, OFFSET, TENTH, TENTH_TILT, PUSH, PUSH_TIME, STRIKE, DETAILS, SEEN, LOGO } from "./timing";

const LANDED = 0.9; // size of the tenth paper on the desk, before the camera moves in

export default function useIntroTimeline(root, timeline) {
  useEffect(() => {
    let cancelled = false;
    const el = root.current;
    const columns = el.querySelector("[data-tenth]").getAnimations({ subtree: true });
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let seen = false;
    try { seen = sessionStorage.getItem(SEEN) === "1"; } catch { }
    if (!still) columns.forEach((a) => a.pause());

    let onResize;

    const ctx = gsap.context((self) => {
      const q = self.selector;
      const [tenth] = q("[data-tenth]");
      const [front] = q("[data-front]");
      const [pile] = q("[data-pile]");
      const [bar] = q("[data-bar]");
      const papers = q("[data-page]");
      const calm = [q("[data-veil]"), q("[data-patch]")];
      const both = [tenth, front]; // the paper and the title printed on it

      // Scale at which the tilted paper still covers every corner of the screen
      const cover = () => {
        const rad = (TENTH_TILT * Math.PI) / 180;
        const { clientWidth: w, clientHeight: h } = el;
        return Math.cos(rad) + Math.sin(rad) * Math.max(w / h, h / w) + 0.01;
      };

      // The nameplate sits exactly behind the real title
      const [title] = q("[data-title]");
      const pad = title.offsetHeight * 0.04;
      gsap.set(q("[data-band]"), { top: title.parentElement.offsetTop + title.offsetTop - pad, height: title.offsetHeight + pad * 2 });

      const tl = gsap.timeline({
        paused: true,
        onComplete: () => {
          gsap.set([...papers, ...both], { willChange: "auto" });
          gsap.set(q("[data-skip]"), { display: "none" });
          if (!still) columns.forEach((a) => a.play());
          el.dataset.done = "true"; // unlocks scrolling and brings in the bars
          try { sessionStorage.setItem(SEEN, "1"); } catch { }
        },
      });
      tl.timeScale(SPEED);

      gsap.set([...papers, ...both], { willChange: "transform" });
      tl.to(bar, { autoAlpha: 0, duration: 0.2 }, 0);

      // Papers stay solid and come from outside the screen, so they never ghost over each other
      papers.forEach((page, i) => {
        const [fx, fy] = FROM[i];
        const [dx, dy] = OFFSET[i];
        const spin = fx < 0 ? -28 : 28;
        tl.set(page, { autoAlpha: 1 }, THROW[i])
          .fromTo(page,
            { x: `${fx * 125}vw`, y: `${fy * 125}vh`, rotation: TILT[i] + spin, scale: 1.18 },
            { x: `${dx}vw`, y: `${dy}vh`, rotation: TILT[i], scale: 1, duration: FLIGHT[i], ease: "power3.out" }, THROW[i]);
        // The pile gives a little under each new paper
        if (i) tl.fromTo(papers.slice(0, i), { scale: 1 }, { scale: 0.988, duration: 0.07, yoyo: true, repeat: 1, ease: "power1.out", immediateRender: false, overwrite: false }, THROW[i] + FLIGHT[i] * 0.45);
      });

      tl.set(both, { autoAlpha: 1 }, TENTH)
        .fromTo(both,
          { y: "125vh", rotation: TENTH_TILT + 20, scale: LANDED * 1.18 },
          { y: 0, rotation: TENTH_TILT, scale: LANDED, duration: 0.6, ease: "power3.out" }, TENTH);

      // Camera push: the paper fills the screen while its title straightens up
      tl.to(tenth, { scale: cover, duration: PUSH_TIME, ease: "power3.inOut" }, PUSH)
        .to(front, { scale: 1, rotation: 0, duration: PUSH_TIME, ease: "power3.inOut" }, PUSH)
        .from(calm, { autoAlpha: 0, duration: PUSH_TIME * 0.6, ease: "power1.inOut" }, PUSH + PUSH_TIME * 0.2)
        .to(q("[data-band]"), { autoAlpha: 0, duration: PUSH_TIME * 0.5, ease: "power1.inOut" }, PUSH + PUSH_TIME * 0.35)
        .to(pile, { scale: 1.25, duration: PUSH_TIME, ease: "power3.inOut" }, PUSH)
        .set([pile, q("[data-desk]")], { autoAlpha: 0 }, PUSH + PUSH_TIME);

      // First slash wipes the number away as it passes, second one completes the X
      const [up, down] = q("[data-slash]");
      tl.fromTo(up, { strokeDashoffset: 1 }, { strokeDashoffset: 0, duration: 0.26, ease: "power2.in" }, STRIKE)
        .fromTo(q("[data-num]"), { clipPath: "inset(-10% 0% -10% 0%)" }, { clipPath: "inset(-10% 0% -10% 100%)", duration: 0.2, ease: "power1.in" }, STRIKE + 0.08)
        .set(q("[data-num]"), { autoAlpha: 0 }, STRIKE + 0.28)
        .fromTo(down, { strokeDashoffset: 1 }, { strokeDashoffset: 0, duration: 0.2, ease: "power3.out" }, STRIKE + 0.26)
        .fromTo(title, { x: "0.03em", y: "-0.025em" }, { x: 0, y: 0, duration: 0.45, ease: "elastic.out(1.1, 0.3)", immediateRender: false }, STRIKE + 0.28);

      tl.fromTo(q("[data-after]"), { autoAlpha: 0, y: 18 }, { autoAlpha: 1, y: 0, duration: 0.5, stagger: 0.09, ease: "power3.out" }, DETAILS);

      onResize = () => { if (tl.progress() === 1) gsap.set(tenth, { scale: cover() }); };
      window.addEventListener("resize", onResize);

      timeline.current = tl;
      if (seen || still) {
        tl.progress(1);
        return;
      }

      // Real loading: the line under the logo fills as fonts and images arrive
      const sources = [LOGO, ...editions.map((e) => e.photo).filter(Boolean)];
      const jobs = [
        document.fonts.ready,
        ...sources.map((src) => {
          const img = new Image();
          img.src = src;
          return img.decode();
        }),
        new Promise((ok) => setTimeout(ok, 900)), // long enough to read the logo
      ];
      let ready = 0;
      const step = () => {
        ready += 1;
        if (!cancelled) self.add(() => gsap.to(bar.firstElementChild, { scaleX: ready / jobs.length, duration: 0.3, ease: "power2.out" }));
      };
      Promise.all(jobs.map((job) => job.catch(() => { }).then(step))).then(() => {
        if (cancelled) return;
        self.add(() => gsap.delayedCall(0.3, () => tl.play()));
      });
    }, root);

    return () => {
      cancelled = true;
      window.removeEventListener("resize", onResize);
      ctx.revert();
      columns.forEach((a) => a.play());
    };
  }, [root, timeline]);
}
