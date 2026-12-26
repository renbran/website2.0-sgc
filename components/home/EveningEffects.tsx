"use client";

import { useEffect } from "react";
import { loadGsap } from "@/lib/lenis";

/** Plays the opening story with the scroll. Layout and starting states are in evening.css. */
export default function EveningEffects() {
  useEffect(() => {
    let stop = false;
    let undo = () => {};
    void loadGsap().then(({ gsap }) => {
      if (stop) return;
      const mm = gsap.matchMedia();
      undo = () => mm.revert();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const scenes = gsap.utils.toArray<HTMLElement>(".ev-scene");
        const tl = gsap.timeline({ defaults: { ease: "none", duration: 0.25 }, scrollTrigger: { trigger: ".ev", start: "top top", end: "bottom bottom", scrub: 0.5 } });
        // One scene per second of timeline; each leaves before the next arrives.
        scenes.forEach((s, i) => {
          if (i) tl.fromTo(s, { autoAlpha: 0, y: 40 }, { autoAlpha: 1, y: 0, ease: "power2.out" }, i - 0.2);
          if (i < scenes.length - 1) tl.to(s, { autoAlpha: 0, y: -40, ease: "power1.in", duration: 0.2 }, i + 0.58);
        });
        tl.fromTo(".ev-dark", { opacity: 0 }, { opacity: 1, duration: 0.5 }, 0.7)
          .fromTo(".ev-reply", { autoAlpha: 0, scale: 0.7 }, { autoAlpha: 1, scale: 1, stagger: 0.09, duration: 0.12, ease: "back.out(2)" }, 1.75)
          .to(".ev-reply", { autoAlpha: 0, scale: 0.7, stagger: 0.03, duration: 0.12 }, 2.7)
          // The lift rises, and each floor lights as it passes.
          .fromTo(".ev-lift", { scaleY: 0 }, { scaleY: 1, duration: 0.75 }, 2.9)
          .fromTo(".ev-dark", { "--lit": 0 }, { "--lit": 1, duration: 0.75 }, 2.9)
          .fromTo(".ev-line", { scaleX: 0 }, { scaleX: 1, stagger: 0.11, duration: 0.2, ease: "power2.out" }, 2.95)
          .fromTo(".ev-shot", { scale: 1 }, { scale: 1.06, duration: 1.6, ease: "power1.inOut" }, 0.4)
          .to(".ev-shot", { scale: 1, duration: 1.2, ease: "power1.inOut" }, 2.8)
          .fromTo(".ev-answer", { scale: 0.85 }, { scale: 1, duration: 0.3, ease: "back.out(1.6)" }, 3.85)
          .to({}, { duration: 0.4 }, 4.6); // Time to read the last scene.
      });
      mm.add("(min-width: 1024px) and (prefers-reduced-motion: no-preference)", () => {
        const film = document.querySelector<HTMLVideoElement>(".ev-shot video");
        if (!film) return;
        const io = new IntersectionObserver(([e]) => (e.isIntersecting ? void film.play().catch(() => {}) : film.pause()));
        const start = () => io.observe(film);
        if (document.readyState === "complete") start();
        else window.addEventListener("load", start, { once: true });
        return () => {
          io.disconnect();
          window.removeEventListener("load", start);
        };
      });
    });
    return () => {
      stop = true;
      undo();
    };
  }, []);
  return null;
}
