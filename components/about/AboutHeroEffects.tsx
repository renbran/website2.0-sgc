"use client";

import { isMotionPaused, MOTION_EVENT } from "@/components/ui/PauseMotion";
import { useEffect } from "react";
import { loadGsap } from "@/lib/lenis";

const HIDDEN = { autoAlpha: 0, scale: 0.6, y: 12 };
const SHOWN = { autoAlpha: 1, scale: 1, y: 0, duration: 0.5, ease: "back.out(1.7)" };
const ZOOM = 1.18; // How much the lens enlarges the room.

/** Scrolling chooses the scene, the scene plays at its own pace. Only transforms and opacity move. */
export default function AboutHeroEffects() {
  useEffect(() => {
    let stop = false;
    let undo = () => {};
    const ready = [...document.querySelectorAll<HTMLImageElement>(".ah-shot img")].map((img) => img.decode().catch(() => {}));
    void Promise.all([loadGsap(), ...ready]).then(([{ gsap, ScrollTrigger }]) => {
      const shot = document.querySelector<HTMLElement>(".ah-shot");
      const lens = document.querySelector<HTMLElement>(".ah-lens");
      if (stop || !shot || !lens) return;
      const mm = gsap.matchMedia();
      undo = () => mm.revert();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const scenes = gsap.utils.toArray<HTMLElement>(".ah-scene");
        const finds = gsap.utils.toArray<HTMLElement>(".ah-find");
        const spots = finds.map((el) => ({ x: Number(el.dataset.x), y: Number(el.dataset.y) }));
        const wide = matchMedia("(min-width: 1024px) and (min-aspect-ratio: 3/2)").matches;
        const at = { ...spots[1] };
        let now = 0;
        let [w, h, r] = [0, 0, 0];

        // The lens moves one way and its picture moves the other, so the room stands still.
        const setLens = [gsap.quickSetter(lens, "x", "px"), gsap.quickSetter(lens, "y", "px")];
        const setRoom = [gsap.quickSetter(lens.children[0], "x", "px"), gsap.quickSetter(lens.children[0], "y", "px")];
        gsap.set(lens.children[0], { scale: ZOOM, transformOrigin: "0 0" });
        // On the first screen, whoever the light finds answers our question.
        let heard = -1;
        const hear = (n: number) => {
          if (n === heard) return;
          if (heard >= 0) gsap.to([finds[heard].children[2], finds[heard].children[3]], { ...HIDDEN, duration: 0.2, overwrite: true });
          if (n >= 0) {
            gsap.fromTo(finds[n].children[2], HIDDEN, { ...SHOWN, overwrite: true });
            gsap.fromTo(finds[n].children[3], HIDDEN, { ...SHOWN, delay: 0.75, overwrite: true });
          }
          heard = n;
        };
        const draw = () => {
          hear(now ? -1 : spots.findIndex((s) => Math.abs(s.x - at.x) < 0.075 && Math.abs(s.y - at.y) < 0.2));
          setLens[0](at.x * w - r);
          setLens[1](at.y * h - r);
          setRoom[0](r - at.x * w * ZOOM);
          setRoom[1](r - at.y * h * ZOOM);
        };
        // On a phone only part of the room fits, so the room slides to what matters.
        const pan = (x: number, duration: number) => {
          if (wide) return;
          const view = window.innerWidth;
          gsap.to(shot, { x: Math.max(view - w, Math.min(0, view / 2 - x * w)), duration, ease: "power2.inOut", overwrite: "auto" });
        };
        const measure = () => {
          [w, h, r] = [shot.offsetWidth, shot.offsetHeight, lens.offsetWidth / 2];
          draw();
          pan(at.x, 0);
        };
        window.addEventListener("resize", measure);

        let walk: gsap.core.Timeline | undefined;
        const visit = (tl: gsap.core.Timeline, i: number, duration: number, when?: string) =>
          tl.to(at, { ...spots[i], duration, ease: "power2.inOut", onStart: () => pan(spots[i].x, duration), onUpdate: draw }, when);

        // Until the visitor takes the lens, it walks around the room by itself.
        const roam = () => {
          walk?.kill();
          if (isMotionPaused()) return;
          walk = gsap.timeline({ repeat: -1 });
          for (const i of [0, 1, 2, 1]) visit(walk, i, 1.9, "+=2.6");
        };

        const play = (i: number) => {
          const down = i > now ? 1 : -1;
          scenes.forEach((s, k) => {
            if (k !== i) gsap.to(s, { autoAlpha: 0, y: -28 * down, duration: 0.3, ease: "power2.in", overwrite: true });
          });
          gsap.set(scenes[i], { y: 0, overwrite: true });
          gsap.to(scenes[i], { autoAlpha: 1, duration: 0.15, delay: 0.26 });
          gsap.fromTo(scenes[i].querySelectorAll(".w > span"), { yPercent: 115 }, { yPercent: 0, duration: 0.9, ease: "expo.out", stagger: 0.05, delay: 0.28, overwrite: true });
          gsap.fromTo(scenes[i].querySelectorAll(".ah-in"), { opacity: 0, y: 22 }, { opacity: 1, y: 0, duration: 0.7, ease: "power3.out", stagger: 0.14, delay: 0.5, overwrite: true });

          const before = finds.map((f) => f.children[0]);
          const after = finds.map((f) => f.children[1]);
          walk?.kill();
          gsap.to(".ah-night", { opacity: i === 2 ? 0 : 1, duration: 1.3, ease: "power2.inOut", overwrite: true });
          gsap.to(lens, { autoAlpha: i === 2 ? 0 : 1, scale: i === 2 ? 1.5 : 1, duration: 0.7, ease: "power2.inOut", overwrite: "auto" });
          gsap.to(after, { ...HIDDEN, duration: 0.2, overwrite: true });
          if (i === 0) {
            gsap.to(before, { ...HIDDEN, duration: 0.2, overwrite: true });
            roam();
          } else if (i === 1) {
            gsap.set(before, { ...HIDDEN, overwrite: true });
            walk = gsap.timeline({ delay: 0.3 });
            spots.forEach((_, n) => {
              // On a phone the room slides, so a note left behind would be cut by the edge.
              if (n && w > window.innerWidth * 1.3) walk!.to(before[n - 1], { ...HIDDEN, duration: 0.2 });
              visit(walk!, n, 1);
              walk!.to(before[n], SHOWN, "-=0.15");
            });
          } else {
            gsap.to(before, { ...HIDDEN, duration: 0.25, stagger: 0.16, delay: 0.5, overwrite: true });
            gsap.to(w > window.innerWidth * 1.3 ? after.slice(1) : after, { ...SHOWN, stagger: 0.16, delay: 0.75, overwrite: true });
            pan(0.76, 1.2);
          }
          now = i;
          draw();
        };

        gsap.set(finds.flatMap((f) => [...f.children]), { autoAlpha: 0 });
        measure();
        roam();

        const follow = (e: PointerEvent) => {
          if (e.pointerType !== "mouse" || now) return;
          const box = shot.getBoundingClientRect();
          walk?.kill();
          gsap.to(at, { x: (e.clientX - box.left) / box.width, y: (e.clientY - box.top) / box.height, duration: 0.7, ease: "power3.out", overwrite: true, onUpdate: draw });
        };
        const stage = shot.parentElement!;
        const leave = () => void (now || roam());
        stage.addEventListener("pointermove", follow);
        stage.addEventListener("pointerleave", leave);
        window.addEventListener(MOTION_EVENT, leave);

        ScrollTrigger.create({
          trigger: ".ah",
          start: "top top",
          end: "bottom bottom",
          onUpdate: (st) => {
            const i = Math.min(scenes.length - 1, Math.floor(st.progress * scenes.length));
            if (i !== now) play(i);
          },
        });
        ScrollTrigger.create({ trigger: ".ah", start: "top bottom", end: "bottom top", onToggle: (st) => void (st.isActive ? walk?.play() : walk?.pause()) });
        return () => {
          walk?.kill();
          gsap.killTweensOf(at);
          window.removeEventListener("resize", measure);
          stage.removeEventListener("pointermove", follow);
          stage.removeEventListener("pointerleave", leave);
          window.removeEventListener(MOTION_EVENT, leave);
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
