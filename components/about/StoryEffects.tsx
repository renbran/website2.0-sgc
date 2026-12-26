"use client";

import { useEffect } from "react";
import { loadGsap } from "@/lib/lenis";

// Share of the building picture still unbuilt (from the top) once each floor is
// finished, ground floor first. The last value is the roof.
const FLOORS = [0.83, 0.695, 0.56, 0.43, 0.295, 0.16, 0];

/** Builds the building floor by floor. Without it the building is simply complete. */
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
        gsap.fromTo(".st-events", { "--line": 0 }, { "--line": 1, ease: "none", scrollTrigger: { trigger: ".st-events", start: "top 60%", end: "bottom 60%", scrub: 0.4 } });
        items.forEach((li, i) => {
          ScrollTrigger.create({ trigger: li, start: "top 62%", end: "bottom 62%", toggleClass: { targets: li, className: "st-on" } });
          // Spread the seven heights over however many events are published.
          const floor = (n: number) => FLOORS[Math.round((n / Math.max(1, items.length - 1)) * (FLOORS.length - 1))];
          gsap.fromTo(
            ".st-building",
            { "--unbuilt": i ? floor(i - 1) : 1 },
            { "--unbuilt": floor(i), ease: "power1.inOut", immediateRender: i === 0, scrollTrigger: { trigger: li, start: "top 85%", end: "top 40%", scrub: 0.6 } },
          );
        });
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
