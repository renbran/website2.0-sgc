"use client";

import Image from "next/image";
import { usePathname } from "next/navigation";
import { useState } from "react";

// A faint picture behind the plainer pages, matched to the topic. The homepage and
// /about carry their own full-screen artwork, so they are deliberately not listed.
// First match wins: keep the longer paths above their parents.
const PICTURES: [path: string, picture: string][] = [
  ["/services/construction-erp-software-uae", "building/operations"],
  ["/services/odoo-real-estate-brokerage-dubai", "services/marina-towers"],
  ["/services/uae-e-invoicing-odoo", "services/paper-or-laptop"],
  ["/services/odoo-implementation-rescue", "services/last-puzzle-piece"],
  ["/services/uae-corporate-tax-compliance", "services/separate-binders"],
  ["/services/outsourced-financial-reporting", "building/finance"],
  ["/services/ai-automation-finance", "building/ai"],
  ["/services/independent-odoo-consultant-dubai", "sections/human-founders-discussion"],
  ["/services", "building/evening-lit"],
  ["/accounting", "services/first-year-budget"],
  ["/pricing", "services/marina-towers"],
  ["/subscribe", "services/marina-towers"],
  ["/case-studies/construction-erp-vat-readiness", "building/operations"],
  ["/case-studies", "services/marina-towers"],
  ["/contact", "sections/human-founders-discussion"],
  ["/diagnostic", "services/last-puzzle-piece"],
  ["/platform", "services/home-on-time"],
  ["/privacy", "services/separate-binders"],
  ["/terms", "services/separate-binders"],
  ["/legal", "services/separate-binders"],
];

export default function PageWatermark() {
  const pathname = usePathname() ?? "";
  // Shown only once loaded, so the navy tint never appears without its picture.
  const [loaded, setLoaded] = useState("");
  const picture = PICTURES.find(([path]) => pathname === path || pathname.startsWith(path + "/"))?.[1];
  if (!picture) return null;
  const ext = picture.startsWith("sections/") ? "jpg" : "webp";
  return (
    <div aria-hidden className="page-watermark" data-loaded={loaded === picture || undefined}>
      <Image key={picture} src={`/images/${picture}.${ext}`} alt="" fill sizes="100vw" fetchPriority="low" onLoad={() => setLoaded(picture)} />
    </div>
  );
}
