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

      mm.add("(min-width: 1024px) and (prefers-reduced-motion: no-preference)", () => {
        // Each result card settles back a little as the next one slides over it.
        gsap.utils.toArray<HTMLElement>(".tm-result").slice(0, -1).forEach((card) => {
          gsap.to(card, { scale: 0.94, transformOrigin: "50% 0%", ease: "none", scrollTrigger: { trigger: card.nextElementSibling, start: "top 75%", end: "top 130px", scrub: true } });
        });
      });

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        // The four stages light up one after another.
        gsap.fromTo(".tm-steps li", { "--p": 0, opacity: 0.4 }, { "--p": 1, opacity: 1, stagger: 1, duration: 1, ease: "none", scrollTrigger: { trigger: ".tm-steps", start: "top 85%", end: "bottom 65%", scrub: true } });

        // The before-and-after bars wait until they can be seen.
        const cards = gsap.utils.toArray<HTMLElement>(".tm-result").filter((c) => c.getBoundingClientRect().top > window.innerHeight);
        cards.forEach((card) => {
          card.dataset.wait = "";
          ScrollTrigger.create({ trigger: card, start: "top 55%", once: true, onEnter: () => delete card.dataset.wait });
        });

        const below = gsap.utils
          .toArray<HTMLElement>(".tm-head, .tm-prices > div, .tm-faq > h2, .tm-faq details, .tm-talk > *")
          .filter((el) => el.getBoundingClientRect().top > window.innerHeight);
        gsap.set(below, { opacity: 0, y: 36 });
        ScrollTrigger.batch(below, {
          start: "top 90%",
          once: true,
          onEnter: (els) => gsap.to(els, { opacity: 1, y: 0, duration: 0.8, stagger: 0.09, ease: "power3.out", clearProps: "transform" }),
        });
        return () => cards.forEach((card) => delete card.dataset.wait);
      });
    });
    return () => {
      stop = true;
      undo();
    };
  }, []);
  return null;
}
