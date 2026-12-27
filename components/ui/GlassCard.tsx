"use client";

import { useReducedMotion } from "@/hooks/useReducedMotion";
import type { ReactNode } from "react";

interface GlassCardProps {
  children: ReactNode;
  className?: string;
  /** Applied to the inner card surface (the padded, overflow-hidden box). */
  contentClassName?: string;
  featured?: boolean;
  /**
   * Optional click target — when set, renders a button surface with the
   * appropriate focus ring + hover state. Keep href/internal links via the
   * children body, not via this prop.
   */
  as?: "div" | "article" | "section";
}

/**
 * GlassCard — premium featured-card surface used by:
 *   - TierCard (pricing popular tier)
 *   - ContactSection (featured Option B)
 *   - PricingSection retainer (Silver featured tier)
 *
 * Visual: dark-translucent surface, thin gold top-edge highlight, soft inner
 * border, hover-lift with subtle gold glow. Honors reduced-motion.
 *
 * The hover-lift is now a CSS transform transition rather than a `motion.div`,
 * so this component no longer pulls the animation library into the bundle.
 */
export default function GlassCard({
  children,
  className,
  contentClassName,
  featured = false,
  as = "article",
}: GlassCardProps) {
  const reduced = useReducedMotion();
  const Wrap = as;

  return (
    <div
      className={`relative transition-transform duration-[250ms] ease-[cubic-bezier(0.22,1,0.36,1)] ${
        reduced ? "" : "hover:-translate-y-[3px]"
      } ${className ?? ""}`}
    >
      {/* Top-edge gold hairline — premium "edge-lit" feel */}
      <div
        aria-hidden
        className={`pointer-events-none absolute inset-x-3 top-0 h-px ${
          featured ? "" : "opacity-60"
        }`}
        style={{
          background:
            "linear-gradient(90deg, transparent 0%, rgba(234,238,244,0.55) 50%, transparent 100%)",
        }}
      />
      <Wrap
        className={`relative h-full overflow-hidden rounded-2xl border backdrop-blur-md transition-shadow duration-300 ${
          featured
            ? "border-[rgba(234,238,244,0.18)] bg-[rgba(15,48,106,0.6)] shadow-[0_0_30px_rgba(104,150,220,0.18)] hover:shadow-[0_8px_36px_rgba(104,150,220,0.28)]"
            : "border-[var(--border)] bg-[var(--surface)]"
        } ${contentClassName ?? ""}`}
      >
        {children}
      </Wrap>
    </div>
  );
}
