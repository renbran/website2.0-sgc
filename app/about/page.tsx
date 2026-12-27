import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import BreadcrumbJsonLd from "@/components/seo/BreadcrumbJsonLd";
import AboutHero from "@/components/about/AboutHero";
import CompanyStory from "@/components/about/CompanyStory";
import FirstDays from "@/components/about/FirstDays";
import WhatWeDo from "@/components/about/WhatWeDo";
import { Talk } from "@/components/home/HomeSections";
import "@/styles/about.css";

export const metadata: Metadata = {
  title: "About — Tachimao | Finance-Led Odoo & AI Team in Dubai",
  description:
    "Tachimao is a Dubai-based team of finance and systems practitioners delivering Odoo ERP, AI finance automation and CFO advisory for UAE mid-market companies.",
  alternates: { canonical: "/about" },
  robots: { index: true, follow: true },
  keywords: [
    "Tachimao team",
    "Odoo consultant Dubai",
    "finance practitioners UAE",
    "UAE mid-market consultancy",
    "practitioner-led Odoo UAE",
    "Odoo implementation team Dubai",
    "AI finance automation UAE",
    "CFO advisory UAE",
    "UAE finance operations team",
  ],
  openGraph: {
    title: "About Us — Tachimao",
    description:
      "A Dubai-based team of finance and systems practitioners delivering Odoo ERP, AI automation and CFO advisory for UAE mid-market companies.",
    type: "website",
    locale: "en_AE",
    url: "https://tachimao.com/about",
    // Route-level `openGraph` replaces (not merges with) the root layout's
    // openGraph object, so the shared /opengraph-image must be re-declared
    // here — otherwise this page silently ships with no social preview image.
    images: ["/opengraph-image"],
  },
  twitter: {
    card: "summary_large_image",
    title: "About Tachimao",
    description:
      "Built by operators, not consultants. Finance and systems practitioners who diagnose before they prescribe.",
    images: ["/opengraph-image"],
  },
  other: {
    datePublished: "2026-09-02",
    dateModified: "2026-12-27",
  },
};

// The public site is anonymous (founder direction 2026-09-02, confirmed
// 2026-12-26): no names, no Person JSON-LD, no individual credentials.

export default function AboutPage() {
  return (
    <>
      <Navbar />
      <BreadcrumbJsonLd
        crumbs={[
          { name: "Home", path: "/" },
          { name: "About", path: "/about" },
        ]}
      />
      <main id="main" className="relative min-h-screen w-full bg-[var(--sgc-gradient-bg)]">
        <AboutHero />
        <WhatWeDo />
        <CompanyStory between={<FirstDays />} />
        <div className="tm-home">
          <Talk title="Tell us where it hurts." body="One message is enough. We will tell you what we would look at first, within one business day." />
        </div>
      </main>
      <Footer />
    </>
  );
}
