"use client";

import { useEffect } from "react";
import { isMotionPaused, MOTION_EVENT } from "@/components/ui/PauseMotion";
import { loadGsap } from "@/lib/lenis";

const OWED = 1842500;

/**
 * Scrolling chooses the scene; each scene then plays at its own pace, so it always
 * finishes cleanly however fast or slow the visitor scrolls. Only transforms and
 * opacity are animated. Starting states are in evening.css.
 */
export default function EveningEffects() {
  useEffect(() => {
    let stop = false;
    let undo = () => {};
    // Prepare the pictures first, so that the first light change does not stutter.
    const ready = [...document.querySelectorAll<HTMLImageElement>(".ev-shot img")].map((img) => img.decode().catch(() => {}));
    void Promise.all([loadGsap(), ...ready]).then(([{ gsap, ScrollTrigger }]) => {
      if (stop) return;
      const mm = gsap.matchMedia();
      undo = () => mm.revert();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const scenes = gsap.utils.toArray<HTMLElement>(".ev-scene");
        const floors = gsap.utils.toArray<HTMLElement>(".ev-shot .lb-floor");
        const count = document.querySelector<HTMLElement>(".ev-count");
        const money = { n: OWED };
        const car = ".ev-shot .lb-car";
        const STOREY = -157; // One storey, as a percentage of the lift car's height.
        let now = 0;

        // While the visitor reads the first screen, the lift goes about its evening.
        const idle = gsap.timeline({ repeat: -1, repeatDelay: 1.6, defaults: { ease: "power2.inOut" } });
        idle.to(car, { yPercent: STOREY * 3, duration: 4 }).to(car, { yPercent: STOREY, duration: 3, delay: 1.6 }).to(car, { yPercent: STOREY * 5, duration: 5, delay: 1.6 }).to(car, { yPercent: 0, duration: 5.5, delay: 1.6 });

        const play = (i: number) => {
          const down = i > now ? 1 : -1;
          scenes.forEach((s, k) => {
            if (k !== i) gsap.to(s, { autoAlpha: 0, y: -28 * down, duration: 0.3, ease: "power2.in", overwrite: true });
          });
          const scene = scenes[i];
          gsap.set(scene, { y: 0, overwrite: true });
          gsap.to(scene, { autoAlpha: 1, duration: 0.15, delay: 0.26 });
          gsap.fromTo(scene.querySelectorAll(".w > span"), { yPercent: 115 }, { yPercent: 0, duration: 0.9, ease: "expo.out", stagger: 0.05, delay: 0.28, overwrite: true });
          gsap.fromTo(scene.querySelectorAll(".ev-in"), { opacity: 0, y: 22 }, { opacity: 1, y: 0, duration: 0.7, ease: "power3.out", stagger: 0.2, delay: 0.5, overwrite: true });

          if (i) idle.pause();
          else if (!isMotionPaused()) idle.restart(true);
          if (i === 1) {
            // The lights go out from the top, with a small flicker.
            gsap.to([...floors].reverse(), { opacity: 0, duration: 0.3, ease: "steps(3)", stagger: 0.13, delay: 0.3, overwrite: true });
          } else if (i === 2) {
            gsap.to(floors, { opacity: 0, duration: 0.4, overwrite: true });
          } else if (i === 3) {
            gsap.fromTo(car, { yPercent: 0 }, { yPercent: STOREY * 5, duration: 2.4, ease: "sine.inOut", delay: 0.4, overwrite: true });
            gsap.to(floors, { opacity: 1, duration: 0.55, ease: "power2.out", stagger: 0.34, delay: 0.5, overwrite: true });
          } else {
            gsap.to(floors, { opacity: 1, duration: 0.6, overwrite: true });
          }
          gsap.to(".ev-line", { scaleX: i > 2 ? 1 : 0, duration: 0.9, ease: "expo.out", stagger: i === 3 ? 0.34 : 0, delay: i === 3 ? 0.6 : 0, overwrite: true });
          if (i === 2) gsap.fromTo(".ev-reply", { autoAlpha: 0, scale: 0.6, y: 14 }, { autoAlpha: 1, scale: 1, y: 0, duration: 0.5, ease: "back.out(1.7)", stagger: 0.17, delay: 0.55, overwrite: true });
          else gsap.to(".ev-reply", { autoAlpha: 0, scale: 0.9, duration: 0.22, stagger: 0.02, overwrite: true });
          if (i === 4 && count) gsap.fromTo(money, { n: 0 }, { n: OWED, duration: 1.5, delay: 0.7, ease: "expo.out", overwrite: true, onUpdate: () => void (count.textContent = Math.round(money.n).toLocaleString("en-US")) });
          // A slow push in while the evening gets worse, and back out once it is solved.
          gsap.to(".ev-shot", { scale: [1, 1.04, 1.08, 1.03, 1][i], duration: 2.2, ease: "power2.inOut", overwrite: true });
          now = i;
        };

        ScrollTrigger.create({
          trigger: ".ev",
          start: "top top",
          end: "bottom bottom",
          onUpdate: (st) => {
            const i = Math.min(scenes.length - 1, Math.floor(st.progress * scenes.length));
            if (i !== now) play(i);
          },
        });
        ScrollTrigger.create({ trigger: ".ev", start: "top bottom", end: "bottom top", onToggle: (st) => void (st.isActive && !now && !isMotionPaused() ? idle.play() : idle.pause()) });
        const sync = () => void (now || isMotionPaused() ? idle.pause() : idle.play());
        window.addEventListener(MOTION_EVENT, sync);
        gsap.fromTo(".ev-bar", { scaleX: 0 }, { scaleX: 1, ease: "none", scrollTrigger: { trigger: ".ev", start: "top top", end: "bottom bottom", scrub: true } });
        return () => {
          window.removeEventListener(MOTION_EVENT, sync);
          if (count) count.textContent = OWED.toLocaleString("en-US");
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
