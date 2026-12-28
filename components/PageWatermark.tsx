"use client";

import Image from "next/image";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

// Faint Dubai views behind the plainer pages: one fades into the next as the visitor
// scrolls. The homepage and /about carry their own full-screen artwork, so they are
// deliberately not listed. First match wins: keep longer paths above their parents.
// Files: public/images/dubai (Unsplash licence, free for commercial use).
const VIEWS: [path: string, views: string[]][] = [
  ["/services/construction-erp-software-uae", ["tower-cranes", "skyline-interchange", "marina-above"]],
  ["/services/odoo-real-estate-brokerage-dubai", ["marina-yachts", "marina-above", "skyline-sunset"]],
  ["/services/uae-e-invoicing-odoo", ["creek-dhows", "skyline-morning", "creek-abras"]],
  ["/services/odoo-implementation-rescue", ["skyline-sunset", "tower-cranes", "skyline-morning"]],
  ["/services/uae-corporate-tax-compliance", ["creek-abras", "creek-dhows", "skyline-interchange"]],
  ["/services/outsourced-financial-reporting", ["marina-above", "skyline-morning", "creek-dhows"]],
  ["/services/ai-automation-finance", ["skyline-morning", "skyline-interchange", "marina-yachts"]],
  ["/services/independent-odoo-consultant-dubai", ["creek-dhows", "skyline-sunset", "marina-above"]],
  ["/services", ["skyline-interchange", "creek-abras", "marina-above"]],
  ["/accounting", ["creek-abras", "skyline-morning", "marina-yachts"]],
  ["/pricing", ["skyline-morning", "marina-above", "skyline-sunset"]],
  ["/subscribe", ["marina-above", "skyline-morning", "skyline-sunset"]],
  ["/case-studies/construction-erp-vat-readiness", ["tower-cranes", "skyline-morning", "creek-dhows"]],
  ["/case-studies", ["marina-yachts", "skyline-interchange", "skyline-sunset"]],
  ["/contact", ["skyline-sunset", "creek-dhows", "skyline-morning"]],
  ["/diagnostic", ["skyline-morning", "creek-abras", "skyline-interchange"]],
  ["/platform", ["skyline-interchange", "marina-above", "skyline-morning"]],
  ["/privacy", ["creek-dhows", "skyline-morning", "creek-abras"]],
  ["/terms", ["creek-abras", "skyline-morning", "creek-dhows"]],
  ["/legal", ["creek-dhows", "skyline-morning", "creek-abras"]],
];

export default function PageWatermark() {
  const pathname = usePathname() ?? "";
  const views = VIEWS.find(([path]) => pathname === path || pathname.startsWith(path + "/"))?.[1];
  const count = views?.length ?? 0;
  const [active, setActive] = useState(0);
  // A view shows only once loaded, so the navy tint never appears without its picture.
  const [loaded, setLoaded] = useState<string[]>([]);

  useEffect(() => {
    if (!count) return;
    const update = () => {
      const room = document.documentElement.scrollHeight - window.innerHeight;
      const progress = room > 0 ? window.scrollY / room : 0;
      setActive(Math.min(count - 1, Math.max(0, Math.floor(progress * count))));
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, [count, pathname]);

  if (!views) return null;
  const isShown = (view: string, i: number) => i <= active && loaded.includes(view);
  return (
    <div aria-hidden className="page-watermark" data-shown={views.some(isShown) || undefined}>
      {/* Stacked: later views fade in over earlier ones. Only the next one is fetched ahead. */}
      <div>
        {views.map((view, i) =>
          i <= active + 1 ? (
            <Image
              key={view}
              src={`/images/dubai/${view}.webp`}
              alt=""
              fill
              sizes="100vw"
              loading="eager"
              fetchPriority="low"
              data-shown={isShown(view, i) || undefined}
              onLoad={() => setLoaded((all) => (all.includes(view) ? all : [...all, view]))}
            />
          ) : null,
        )}
      </div>
    </div>
  );
}
