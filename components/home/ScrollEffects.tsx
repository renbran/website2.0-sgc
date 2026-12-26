"use client";

import { useEffect } from "react";
import { loadGsap } from "@/lib/lenis";

/**
 * Scroll effects for the homepage. The page is complete without them: everything
 * starts visible, and nothing is hidden unless GSAP has loaded and motion is allowed.
 */
export default function ScrollEffects() {
  useEffect(() => {
    let stop = false;
    let undo = () => {};
    void loadGsap().then(({ gsap, ScrollTrigger }) => {
      if (stop) return;
      const mm = gsap.matchMedia();
      undo = () => mm.revert();

      // Large screens: hold the building and move in through the ground-floor
      // entrance, where the lift story below begins.
      mm.add("(min-width: 1024px) and (prefers-reduced-motion: no-preference)", () => {
        gsap
          .timeline({
            defaults: { ease: "none" },
            scrollTrigger: { trigger: ".tm-map", start: "top top", end: "+=70%", pin: true, scrub: 0.6, invalidateOnRefresh: true },
          })
          .to(".tm-intro, .tm-tabs", { opacity: 0, duration: 0.35 }, 0)
          // A variable, because the floor labels may render after this runs.
          .fromTo(".tm-map", { "--labels": 1 }, { "--labels": 0, duration: 0.25 }, 0)
          .to(".tm-stage", {
            scale: 2.1,
            duration: 1,
            ease: "power1.in",
            transformOrigin: () => {
              const ground = document.querySelector<HTMLElement>(".tm-floor");
              return ground ? `${ground.offsetLeft + ground.offsetWidth / 2}px ${ground.offsetTop + ground.offsetHeight * 0.7}px` : "65% 90%";
            },
          }, 0);
        gsap.from(".tm-frame", { y: 90, scale: 0.94, ease: "none", scrollTrigger: { trigger: ".tm-story", start: "top bottom", end: "top 35%", scrub: 0.6 } });
        gsap.from(".tm-result", { scale: 0.92, y: 60, ease: "none", scrollTrigger: { trigger: ".tm-seg", start: "top bottom", end: "top 40%", scrub: 0.6 } });
      });

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        // The four stages light up one after another.
        gsap.fromTo(".tm-steps li", { "--p": 0, opacity: 0.4 }, { "--p": 1, opacity: 1, stagger: 1, duration: 1, ease: "none", scrollTrigger: { trigger: ".tm-steps", start: "top 85%", end: "bottom 65%", scrub: 0.6 } });

        // The before-and-after bars wait until they can be seen.
        const results = document.getElementById("case-study");
        if (results && results.getBoundingClientRect().top > window.innerHeight) {
          results.dataset.wait = "";
          ScrollTrigger.create({ trigger: ".tm-seg", start: "top 60%", once: true, onEnter: () => delete results.dataset.wait });
        }

        const below = gsap.utils
          .toArray<HTMLElement>(".tm-head, .tm-prices > div, .tm-faq > h2, .tm-faq details, .tm-talk > *")
          .filter((el) => el.getBoundingClientRect().top > window.innerHeight);
        gsap.set(below, { opacity: 0, y: 36 });
        ScrollTrigger.batch(below, {
          start: "top 90%",
          once: true,
          onEnter: (els) => gsap.to(els, { opacity: 1, y: 0, duration: 0.8, stagger: 0.09, ease: "power3.out", clearProps: "transform" }),
        });
        return () => delete results?.dataset.wait;
      });
    });
    return () => {
      stop = true;
      undo();
    };
  }, []);
  return null;
}
