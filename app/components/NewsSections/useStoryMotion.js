import { useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

export default function useStoryMotion(root) {
  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const el = root.current;
    const page = document.documentElement;
    let ctx;
  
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
        // Every effect finishes exactly when its screen is fully in view
        const arrive = (node) => scrub(node.closest("[data-fit]"), "top bottom", "top top");
        all("[data-clip]").forEach((c, i) => {
          gsap.from(c, { y: 120, z: -400, rotationY: (i - 1) * 50, autoAlpha: 0, scrollTrigger: arrive(c) });
        });
        all("[data-door]").forEach((d) => {
          const side = Number(d.dataset.door);
          gsap.from(d, { rotationY: side * 55, autoAlpha: 0.2, transformPerspective: 1200,
            transformOrigin: side > 0 ? "0% 50%" : "100% 50%", scrollTrigger: arrive(d) });
        });
        gsap.from("[data-screen]", { rotationX: 60, scale: 0.7, transformPerspective: 1200, scrollTrigger: arrive(el.querySelector("[data-screen]")) });

        all("[data-gear]").forEach((g) => {
          gsap.to(g, { rotation: 360 * Number(g.dataset.gear), svgOrigin: "50 50", ease: "none", scrollTrigger: scrub(g.parentElement) });
        });
        gsap.from("[data-coin]", { rotationY: 900, scale: 0.3, scrollTrigger: arrive(el.querySelector("[data-coin]")) });
        page.style.scrollSnapType = "y proximity"; // settles on a whole screen
      }, el);

    };

    const observer = new MutationObserver(start);
    observer.observe(el, { subtree: true, attributes: true, attributeFilter: ["data-done"] });
    start();

    return () => {
      observer.disconnect();
      page.style.overflow = "";
      page.style.scrollSnapType = "";
      ctx?.revert();
    };
  }, [root]);
}
