"use client";

import { useEffect } from "react";
import { loadGsap } from "@/lib/lenis";

/** Lights the building floor by floor as the years pass. Without it the building is simply lit. */
export default function StoryEffects() {
  useEffect(() => {
    let stop = false;
    let undo = () => {};
    void loadGsap().then(({ gsap, ScrollTrigger }) => {
      if (stop) return;
      const mm = gsap.matchMedia();
      undo = () => mm.revert();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const items = gsap.utils.toArray<HTMLElement>(".st-events > li");
        gsap.fromTo(".st-events", { "--line": 0 }, { "--line": 1, ease: "none", scrollTrigger: { trigger: ".st-events", start: "top 60%", end: "bottom 60%", scrub: true } });
        const floors = gsap.utils.toArray<HTMLElement>(".st-building .lb-floor");
        // Spread the floors over however many events are published.
        const light = (i: number, duration: number) => {
          const top = Math.round((i / Math.max(1, items.length - 1)) * (floors.length - 1));
          floors.forEach((floor, n) => gsap.to(floor, { opacity: n <= top ? 1 : 0, duration, ease: "power2.inOut", overwrite: true }));
          gsap.to(".st-building .lb-car", { yPercent: -157 * Math.min(top, 5), duration: duration * 1.4, ease: "power2.inOut", overwrite: true });
        };
        light(0, 0);
        items.forEach((li, i) => ScrollTrigger.create({ trigger: li, start: "top 62%", end: "bottom 62%", onToggle: (st) => void (st.isActive && light(i, 0.9)) }));
        const below = gsap.utils.toArray<HTMLElement>(".st-goal > *, .st-checks > div").filter((el) => el.getBoundingClientRect().top > window.innerHeight);
        gsap.set(below, { opacity: 0, y: 36 });
        ScrollTrigger.batch(below, { start: "top 90%", once: true, onEnter: (els) => gsap.to(els, { opacity: 1, y: 0, duration: 0.8, stagger: 0.09, ease: "power3.out" }) });
      });
    });
    return () => {
      stop = true;
      undo();
    };
  }, []);
  return null;
}
