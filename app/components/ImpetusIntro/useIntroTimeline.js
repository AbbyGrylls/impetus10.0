"use client";

import { useEffect } from "react";
import gsap from "gsap";
import { editions } from "./editions";
import { LAND, PRESS, TENTH, ZOOM, TILT, OFFSET, SEEN, LOGO } from "./timing";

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
      const logo = q("[data-logo]")[0];
      const num = q("[data-num]")[0];
      const slot = q("[data-slot]")[0];

      // Offsets that move the corner logo to the centre of the screen.
      // Offsets that move the corner badge to the centre of the screen.
      const r = logo.getBoundingClientRect();
      const box = el.getBoundingClientRect();
      const centerScale = Math.min(window.innerWidth * 0.35, 220) / r.width;
      gsap.set(logo, {
        x: box.left + window.innerWidth / 2 - r.left - r.width / 2,
        y: box.top + window.innerHeight / 2 - r.top - r.height / 2,
        scale: centerScale,
        autoAlpha: 1,
      });

      const tl = gsap.timeline({
        paused: true,
        onComplete: () => {
          el.dataset.done = "true";
          zoom.p = 1; render(); // force the final state: X out, number hidden, paper zoomed
          if (!still) columns.forEach((a) => a.play());
          gsap.set(q("[data-skip]"), { display: "none" });
          try { sessionStorage.setItem(SEEN, "1"); } catch { }
        },
      });
      const count = (n) => () => { num.textContent = `${n}.0`; };

      tl.to(q("[data-logo]"), { autoAlpha: 0, duration: 0.35 }, 0)
        .to(q("[data-black]"), { autoAlpha: 0, duration: 0.45 }, 0.25)
        .fromTo(q("[data-word]"),
          { clipPath: "inset(0 100% 0 0)" },
          { clipPath: "inset(0 0% 0 0)", duration: 0.5 }, 0.6);
      // Editions press in: slow at first, then faster, each at its own angle
      q("[data-page]").forEach((page, i) => {
        const [dx, dy] = OFFSET[i];
        tl.fromTo(page,
          { autoAlpha: 0, scale: 1.25, rotation: TILT[i] * 1.6, x: `${dx}vw`, y: `${dy}vh` },
          { autoAlpha: 1, scale: 1, rotation: TILT[i], duration: PRESS[i], ease: "power3.in" }, LAND[i])
          .call(count(i + 1), [], LAND[i] + PRESS[i]);
      });
      tl.from(q("[data-patch]"), { autoAlpha: 0, duration: 0.6 }, LAND[0]);

      // The tenth paper presses in like the others, then the camera zooms into it.
      const tenth = q("[data-tenth]")[0];
      const angle = TILT[9];
      // Scale at which the tilted paper still covers every corner of the screen.
      const cover = () => {
        const rad = (Math.abs(angle) * Math.PI) / 180;
        const { clientWidth: w, clientHeight: ht } = el;
        return Math.cos(rad) + Math.sin(rad) * Math.max(w / ht, ht / w) + 0.01;
      };
      const zoomAt = TENTH + 1.1;
      tl.fromTo(tenth, { autoAlpha: 0, scale: 1.12, rotation: angle * 1.6 },
        { autoAlpha: 1, scale: 0.9, rotation: angle, duration: 0.45, ease: "power3.in" }, TENTH)
        .call(count(10), [], TENTH + 0.45);

      // ONE motion drives the zoom, the number going under the S and the X coming out of it
      const pile = q("[data-pile]")[0];
      const xWrap = q("[data-x]")[0];
      const xSvg = q("[data-x] svg")[0];
      const clamp = gsap.utils.clamp(0, 1);
      const zoom = { p: 0 };
      let target; // measured once, not on every frame

      const render = () => {
        const p = zoom.p;
        target ??= cover();
        const scale = 0.9 + (target - 0.9) * p;
        gsap.set(tenth, { scale, force3D: true });
        gsap.set(pile, { scale: scale / 0.9, force3D: true });
        gsap.set(num, { xPercent: -100 * clamp(p / 0.5) });            // first half: number goes in
        gsap.set(xSvg, { xPercent: -160 * (1 - clamp((p - 0.5) / 0.5)) }); // second half: X comes out
        // the X's long lower tail is released only as it arrives
        xWrap.style.setProperty("--tail", `calc(-1 * var(--gap) - ${0.6 * clamp((p - 0.88) / 0.12)}em)`);
      };
      gsap.set(xSvg, { xPercent: -160 });

      // Jitter rests and the layers go to the GPU while the camera moves
      const moving = (on) => () => {
        el.toggleAttribute("data-zooming", on);
        gsap.set([tenth, pile], { willChange: on ? "transform" : "auto" });
      };

      tl.call(moving(true), [], zoomAt - 0.15)
        .to(zoom, { p: 1, duration: ZOOM, ease: "power2.inOut", onUpdate: render }, zoomAt)
        .set(pile, { autoAlpha: 0 }, zoomAt + ZOOM)
        .call(moving(false), [], zoomAt + ZOOM)
        // Only now do the columns start
        .call(() => { if (!still) columns.forEach((a) => a.play()); }, [], zoomAt + ZOOM)
        .to(q("[data-after]"), { autoAlpha: 1, duration: 0.5 }, zoomAt + ZOOM - 0.4);

      onResize = () => {
        target = cover();
        if (tl.progress() === 1) gsap.set(tenth, { scale: target });
      };
      window.addEventListener("resize", onResize);

      timeline.current = tl;
      if (seen || still) {
        tl.progress(1);
        return;
      }

      // Real loading: the logo fills with ink as fonts and images arrive
      // Real loading: keep loading.gif centered until fonts and images finish
      const sources = [LOGO, ...editions.map((e) => e.photo).filter(Boolean)];
      const jobs = [
        document.fonts.ready,
        ...sources.map((src) => {
          const img = new Image();
          img.src = src;
          return img.decode();
        }),
      ];
      Promise.all([
        ...jobs.map((job) => job.catch(() => { })),
        new Promise((ok) => setTimeout(ok, 1100)),
      ]).then(() => {
        if (cancelled) return;
        self.add(() => tl.play());
      });
    }, root);

    return () => {
      cancelled = true;
      window.removeEventListener("resize", onResize);
      ctx.revert();
      el.removeAttribute("data-zooming");
      columns.forEach((a) => a.play());
    };
  }, [root, timeline]);

}