"use client";

import { type DependencyList, useEffect, useRef } from "react";

/**
 * Draws the SVG strokes inside a container once, then leaves them fully visible:
 * an icon that keeps erasing itself cannot be read (WCAG 1.4.11, 2.2.2). Skipped
 * when the visitor prefers reduced motion. Equivalent to animejs's drawable draw-on
 * but built on rAF + inline style mutation so we don't ship a 60kb
 * library for a four-line animation.
 *
 * @param deps  React dependency array — re-runs the animation when deps
 *              change (e.g. pass `[isPlaying]` to re-animate on toggle).
 */
export function useLucideDrawerAnimation(deps: DependencyList = []) {
  const root = useRef<HTMLSpanElement>(null);
  const rafRef = useRef<number>(0);

  useEffect(() => {
    const container = root.current;
    if (!container || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const els = container.querySelectorAll<SVGGeometryElement>(
      "svg path, svg circle, svg polyline",
    );
    if (!els.length) return;

    // Capture each path's intrinsic length once and lock the dash array.
    const lens: number[] = [];
    els.forEach((el) => {
      const len = el.getTotalLength();
      lens.push(len);
      el.style.strokeDasharray = `${len} ${len}`;
      el.style.strokeDashoffset = "0";
      el.style.transition = "none";
    });

    const start = performance.now();
    const duration = 700; // ms
    const clear = () =>
      els.forEach((el) => {
        el.style.strokeDasharray = "";
        el.style.strokeDashoffset = "";
        el.style.transition = "";
      });

    const tick = () => {
      const t = (performance.now() - start) / duration;
      if (t >= 1) return clear();
      // ease-in-out quad for smoother feel
      const eased = t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2;
      els.forEach((el, i) => {
        const len = lens[i];
        el.style.strokeDashoffset = `${(1 - eased) * len}px`;
      });
      rafRef.current = requestAnimationFrame(tick);
    };
    rafRef.current = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(rafRef.current);
      clear();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps);

  return root;
}
