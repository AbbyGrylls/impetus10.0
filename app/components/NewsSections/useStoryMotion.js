import { useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

export default function useStoryMotion(root) {
  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const el = root.current;
    const page = document.documentElement;
    let ctx;
    const cleanups = [];

    history.scrollRestoration = "manual";
    window.scrollTo(0, 0);
    page.style.overflow = "hidden"; // locked until the intro finishes

    const start = () => {
      if (ctx || !el.querySelector("[data-done]")) return;
      page.style.overflow = "";
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

      ctx = gsap.context(() => {
        const all = gsap.utils.toArray;
        const scrub = (trigger, from = "top bottom", to = "bottom top") =>
          ({ trigger, start: from, end: to, scrub: 0.6 });

        // Tilted paper straightens, title flies toward the reader
        gsap.timeline({ scrollTrigger: scrub("[data-intro]", "top top", "bottom bottom") })
          .to("[data-tenth]", { rotation: 0, scale: 1.02 }, 0)
          .to(el.querySelector("h1").parentElement, { scale: 2.2, autoAlpha: 0, ease: "power2.in" }, 0.1);

        all("[data-flipgroup]").forEach((h) => {
          gsap.from(h.querySelectorAll("[data-char]"), {
            rotationX: -100, y: 60, autoAlpha: 0, transformOrigin: "50% 100%",
            duration: 0.7, stagger: 0.035, ease: "back.out(1.7)",
            scrollTrigger: { trigger: h, start: "top 88%", toggleActions: "play none none reverse" },
          });
        });

        // Clippings drop out of 3D space and settle at their own angle
        all("[data-clip]").forEach((c, i) => {
          gsap.from(c, {
            z: -700, y: 220, rotationX: 55, rotationY: i % 3 === 1 ? 0 : i ? -40 : 40, autoAlpha: 0,
            scrollTrigger: scrub(c.parentElement, "top 95%", "top 35%"),
          });
        });

        // The two boards swing shut like doors, from the outer edges
        all("[data-door]").forEach((d) => {
          const side = Number(d.dataset.door);
          gsap.from(d, {
            rotationY: side * 75, z: -300, autoAlpha: 0.2,
            transformOrigin: side > 0 ? "0% 50%" : "100% 50%",
            scrollTrigger: scrub(d.parentElement, "top 95%", "top 20%"),
          });
        });

        // The screen rises off the table
        gsap.from("[data-screen]", {
          rotationX: 65, scale: 0.6, y: 120,
          scrollTrigger: scrub("[data-theatre]", "top 90%", "center center"),
        });

        all("[data-gear]").forEach((g) => {
          gsap.to(g, { rotation: 360 * Number(g.dataset.gear), svgOrigin: "50 50", ease: "none", scrollTrigger: scrub(g.parentElement) });
        });
        all("[data-hand]").forEach((h) => {
          gsap.to(h, { rotation: 360 * Number(h.dataset.hand), svgOrigin: "50 50", ease: "none", scrollTrigger: scrub(h.closest("figure")) });
        });
        all("[data-ticker]").forEach((t) => {
          const d = Number(t.dataset.ticker);
          gsap.fromTo(t, { xPercent: d > 0 ? 0 : -40 }, { xPercent: d > 0 ? -40 : 0, ease: "none", scrollTrigger: scrub(t.parentElement) });
        });
        gsap.from("[data-coin]", { rotationY: 900, scale: 0.3, scrollTrigger: scrub("[data-coin]", "top bottom", "center 60%") });
      }, el);

      // Boards tilt toward the mouse
      el.querySelectorAll("[data-tilt]").forEach((card) => {
        const move = (e) => {
          const r = card.getBoundingClientRect();
          gsap.to(card, {
            rotationY: ((e.clientX - r.left) / r.width - 0.5) * 10,
            rotationX: (0.5 - (e.clientY - r.top) / r.height) * 8,
            transformPerspective: 900, duration: 0.4,
          });
        };
        const leave = () => gsap.to(card, { rotationX: 0, rotationY: 0, duration: 0.6 });
        card.addEventListener("pointermove", move);
        card.addEventListener("pointerleave", leave);
        cleanups.push(() => {
          card.removeEventListener("pointermove", move);
          card.removeEventListener("pointerleave", leave);
        });
      });
    };

    const observer = new MutationObserver(start);
    observer.observe(el, { subtree: true, attributes: true, attributeFilter: ["data-done"] });
    start();

    return () => {
      observer.disconnect();
      page.style.overflow = "";
      cleanups.forEach((f) => f());
      ctx?.revert();
    };
  }, [root]);
}
