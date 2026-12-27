"use client";

import { useEffect } from "react";
import { loadGsap } from "@/lib/lenis";

/** Movement for the parts of /about below the opening. Without it everything is simply shown. */
export default function StoryEffects() {
  useEffect(() => {
    let stop = false;
    let undo = () => {};
    void loadGsap().then(({ gsap, ScrollTrigger }) => {
      if (stop) return;
      const mm = gsap.matchMedia();
      undo = () => mm.revert();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        // Fetch and unpack each section's photos well before they are needed, so none lands mid-scroll.
        for (const section of [".fd", ".st-building"])
          ScrollTrigger.create({
            trigger: section,
            start: "top 350%",
            once: true,
            onEnter: () =>
              document.querySelectorAll<HTMLImageElement>(`${section} img`).forEach((img) => {
                img.loading = "eager";
                void img.decode().catch(() => {});
              }),
          });

        // Goal and vision light up word by word, at reading speed.
        gsap.utils.toArray<HTMLElement>(".st-lit").forEach((p) => {
          gsap.fromTo(p.children, { opacity: 0.16 }, { opacity: 1, stagger: 0.1, ease: "none", scrollTrigger: { trigger: p, start: "top 82%", end: "top 38%", scrub: 0.6 } });
        });

        // What we do: each photo drifts a little slower than its card.
        gsap.utils.toArray<HTMLElement>(".wd-photo").forEach((el) => {
          gsap.fromTo(el, { yPercent: -5 }, { yPercent: 5, ease: "none", scrollTrigger: { trigger: el.parentElement, start: "top bottom", end: "bottom top", scrub: true } });
        });

        // The first 90 days: scrolling picks the day, the scene then plays by itself.
        const days = gsap.utils.toArray<HTMLElement>(".fd-scene");
        const numbers = days.map((d) => d.querySelector<HTMLElement>(".fd-day span")!);
        const dayOf = numbers.map((n) => Number(n.textContent));
        const count = { n: 1 };
        let now = 0;
        const show = (i: number) => {
          days.forEach((d, k) => {
            gsap.set(d, { zIndex: k === i ? 2 : k === now ? 1 : 0 });
            if (k !== i) gsap.to(d, { autoAlpha: 0, duration: 0.3, delay: 0.55, overwrite: true });
          });
          const d = days[i];
          gsap.fromTo(d, { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.55, ease: "power1.inOut", overwrite: true });
          gsap.fromTo(d.querySelector(".fd-photo"), { scale: 1.12 }, { scale: 1, duration: 7, ease: "power2.out", overwrite: true });
          gsap.fromTo(d.querySelectorAll(".w > span"), { yPercent: 115 }, { yPercent: 0, duration: 0.9, ease: "expo.out", stagger: 0.06, delay: 0.3, overwrite: true });
          gsap.fromTo(d.querySelector(".fd-in"), { opacity: 0, y: 22 }, { opacity: 1, y: 0, duration: 0.7, ease: "power3.out", delay: 0.65, overwrite: true });
          gsap.to(count, { n: dayOf[i], duration: 1.1, ease: "power2.out", overwrite: true, onUpdate: () => void (numbers[i].textContent = String(Math.round(count.n))) });
          now = i;
        };
        ScrollTrigger.create({
          trigger: ".fd",
          start: "top top",
          end: "bottom bottom",
          onUpdate: (st) => {
            const i = Math.min(days.length - 1, Math.floor(st.progress * days.length));
            if (i !== now) show(i);
          },
        });
        gsap.to(".fd-bar span", { scaleX: 1, ease: "none", scrollTrigger: { trigger: ".fd", start: "top top", end: "bottom bottom", scrub: true } });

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
        const below = gsap.utils.toArray<HTMLElement>(".wd-card, .st-checks > div").filter((el) => el.getBoundingClientRect().top > window.innerHeight);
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
