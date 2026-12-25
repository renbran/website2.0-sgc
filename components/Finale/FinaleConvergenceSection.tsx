"use client";

import { useEffect, useRef, useState } from "react";
import dynamic from "next/dynamic";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import FinaleCaption from "./FinaleCaption";
import FinaleStats from "./FinaleStats";
import ReducedMotionFinaleFallback from "./ReducedMotionFinaleFallback";
import CtaButton from "@/components/ui/CtaButton";
import { useNearViewportFlag } from "@/hooks/useNearViewportFlag";
import { usePrefetchOnInteraction } from "@/hooks/usePrefetchOnInteraction";
import { loadGsap } from "@/lib/lenis";
import {
  activeCaptionIndex,
  STATS_AT,
  SHARD_COUNT_DESKTOP,
  SHARD_COUNT_MOBILE,
} from "./finaleConstants";

const FinaleCanvas = dynamic(() => import("./FinaleCanvas"), { ssr: false });

// Stable module-scope loader for the interaction prefetch.
const prefetchFinaleCanvas = () => import("./FinaleCanvas");

// Act 3 — "Convergence": a 400vh pinned recap of the whole site story.
// Chaos shards → mini helix (Act 1 echo) → hex shield (Act 2 echo) →
// Tachimao mark + outcomes, releasing into the SectionEight letter + CTA.
export default function FinaleConvergenceSection() {
  const containerRef = useRef<HTMLDivElement>(null);
  const scrollProgressRef = useRef(0);

  // Same discipline as the Shield act: mount the WebGL scene only as the
  // user approaches (1.5k px lead), with the chunk prefetched on first
  // interaction rather than at load.
  const canvasNear = useNearViewportFlag(containerRef);
  usePrefetchOnInteraction(prefetchFinaleCanvas);

  const [frameloop, setFrameloop] = useState<"always" | "never">("never");
  const [warming, setWarming] = useState(false);
  const ioActivatedRef = useRef(false);
  const [viewportWidth, setViewportWidth] = useState(1440);

  const reducedMotion = useReducedMotion() ?? false;

  const [activeIndex, setActiveIndex] = useState(0);
  const activeIndexRef = useRef(0);
  const [statsVisible, setStatsVisible] = useState(false);
  const statsVisibleRef = useRef(false);

  const [entranceVisible, setEntranceVisible] = useState(false);
  const entranceFiredRef = useRef(false);

  // GPU warm-up: 6 rAF ticks at mount, then a 1fps heartbeat until the IO
  // activates the canvas (same discipline as ShieldSection — a third canvas
  // must never cold-start mid-scroll). Ticks 4-6 run at p=0.7 to compile the
  // hex/frame/mark material paths that are unreachable at p=0.
  // Starts when the canvas actually mounts (proximity latch), not at load.
  useEffect(() => {
    if (!canvasNear) return;
    let cancelled = false;
    setWarming(true);
    let depth = 0;

    const beat = () => {
      if (cancelled || ioActivatedRef.current) return;
      setWarming(true);
      requestAnimationFrame(() => {
        if (!cancelled && !ioActivatedRef.current) setWarming(false);
        setTimeout(beat, 1200);
      });
    };

    const step = () => {
      if (cancelled) return;
      depth++;
      if (depth === 3) scrollProgressRef.current = 0.7;
      if (depth < 6) {
        requestAnimationFrame(step);
      } else {
        scrollProgressRef.current = 0;
        setWarming(false);
        setTimeout(beat, 1200);
      }
    };
    requestAnimationFrame(step);
    return () => { cancelled = true; };
  }, [canvasNear]);

  useEffect(() => {
    const onResize = () => setViewportWidth(window.innerWidth);
    onResize();
    let timer: ReturnType<typeof setTimeout> | undefined;
    const handle = () => {
      clearTimeout(timer);
      timer = setTimeout(onResize, 80);
    };
    window.addEventListener("resize", handle);
    return () => {
      window.removeEventListener("resize", handle);
      clearTimeout(timer);
    };
  }, []);

  // IO gates the frameloop so this canvas costs ~nothing while the hero and
  // shield acts are on screen.
  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          ioActivatedRef.current = true;
          setWarming(false);
        }
        setFrameloop(entry.isIntersecting ? "always" : "never");
        if (entry.isIntersecting && !entranceFiredRef.current) {
          entranceFiredRef.current = true;
          setEntranceVisible(true);
        }
      },
      { rootMargin: "600px" },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!containerRef.current) return;
    let cancelled = false;
    let ctx: { revert: () => void } | undefined;

    // GSAP + ScrollTrigger load on demand — see lib/lenis.ts.
    void (async () => {
      const { gsap, ScrollTrigger } = await loadGsap();
      if (cancelled || !containerRef.current) return;

      ctx = gsap.context(() => {
        ScrollTrigger.create({
        trigger: containerRef.current,
        start: "top top",
        end: "bottom bottom",
        onUpdate: (self) => {
          scrollProgressRef.current = self.progress;
          const nextIndex = activeCaptionIndex(self.progress);
          if (nextIndex !== activeIndexRef.current) {
            activeIndexRef.current = nextIndex;
            setActiveIndex(nextIndex);
          }
          const showStats = self.progress >= STATS_AT;
          if (showStats !== statsVisibleRef.current) {
            statsVisibleRef.current = showStats;
            setStatsVisible(showStats);
          }
        },
        });
      }, containerRef);
    })();

    return () => {
      cancelled = true;
      ctx?.revert();
    };
  }, []);

  // Native scroll fallback — covers window.scrollTo (e.g. Playwright) before
  // Lenis has driven a ScrollTrigger update for the new position.
  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;
    const onScroll = () => {
      const totalRange = el.offsetHeight - window.innerHeight;
      if (totalRange <= 0) return;
      const progress = Math.max(0, Math.min(1, -el.getBoundingClientRect().top / totalRange));
      scrollProgressRef.current = progress;
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  if (reducedMotion) {
    return <ReducedMotionFinaleFallback />;
  }

  const shardCount = viewportWidth < 768 ? SHARD_COUNT_MOBILE : SHARD_COUNT_DESKTOP;

  return (
    <div
      ref={containerRef}
      id="finale"
      style={{ height: "400vh", position: "relative", scrollMarginTop: "5rem" }}
    >
      <h2 className="sr-only">The Tachimao journey, summarized</h2>
      <div
        style={{
          position: "sticky",
          top: 0,
          height: "100dvh",
          width: "100%",
          overflow: "hidden",
          backgroundColor: "#071229",
          zIndex: 1,
          opacity: entranceVisible ? 1 : 0,
          transform: entranceVisible ? "scale(1)" : "scale(0.96)",
          transition: "opacity 0.7s ease-out, transform 0.7s ease-out",
          willChange: !entranceVisible ? "opacity, transform" : undefined,
        }}
      >
        {canvasNear && (
          <FinaleCanvas
            scrollProgressRef={scrollProgressRef}
            reducedMotion={reducedMotion}
            frameloop={warming ? "always" : frameloop}
            viewportWidth={viewportWidth}
            shardCount={shardCount}
          />
        )}

        {/* Edge vignette — matches the hero/shield acts */}
        <div
          style={{
            position: "absolute",
            inset: 0,
            pointerEvents: "none",
            zIndex: 2,
            background:
              "radial-gradient(ellipse 70% 70% at 50% 50%, transparent 48%, rgba(7,18,41,0.7) 100%)",
          }}
        />

        <FinaleCaption activeIndex={activeIndex} reducedMotion={reducedMotion} hideOnMobile={statsVisible} />

        {statsVisible && <FinaleStats reducedMotion={reducedMotion} />}

        {/* Conversion touchpoint inside the 400vh finale — picks up scroll-driven
            visitors before they reach SectionEight's CTA. Sits above the vignette
            (zIndex 2) and the stats (zIndex 4) and is hidden until stats appear. */}
        {statsVisible && (
          <div
            style={{
              position: "absolute",
              bottom: "clamp(0.5rem, 2vh, 1.25rem)",
              left: "50%",
              transform: "translateX(-50%)",
              zIndex: 5,
              pointerEvents: "auto",
            }}
          >
            <CtaButton
              href="#contact"
              className="px-5 py-2 text-[0.78rem] md:px-6 md:py-3 md:text-[0.88rem]"
            >
              Book a Discovery Call →
            </CtaButton>
          </div>
        )}
      </div>
    </div>
  );
}
