import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import SectionEyebrow from "@/components/ui/SectionEyebrow";
import DiagnosticWizard from "@/components/diagnostic/DiagnosticWizard";
import BreadcrumbJsonLd from "@/components/seo/BreadcrumbJsonLd";
import { IDS } from "@/lib/schema";

const DESCRIPTION =
  "Is your business ready for an ERP system? Answer 12 questions on finance, sales, operations and people. Get your free report in 8 minutes.";

export const metadata: Metadata = {
  title: "Free Business Health Check UAE: 8 Minutes | Tachimao",
  description: DESCRIPTION,
  alternates: { canonical: "/diagnostic" },
  robots: { index: true, follow: true },
  keywords: [
    "free operational diagnostic UAE",
    "ERP health check Dubai",
    "8-minute operations assessment",
    "Odoo readiness check UAE",
    "mid-market ops diagnostic",
    "free ERP audit checklist",
    "operations scorecard UAE",
    "finance sales operations people assessment",
    "Tachimao diagnostic",
    "Odoo suitability score UAE",
  ],
  openGraph: {
    title: "Free Business Health Check UAE | Tachimao",
    description: DESCRIPTION,
    url: "https://tachimao.com/diagnostic",
    type: "website",
    images: ["/opengraph-image"],
  },
  twitter: {
    card: "summary_large_image",
    title: "Free Business Health Check UAE | Tachimao",
    description: DESCRIPTION,
    images: ["/opengraph-image"],
  },
  other: {
    datePublished: "2026-09-02",
    dateModified: "2026-12-27",
  },
};

const structuredData = {
  "@context": "https://schema.org",
  "@type": "Quiz",
  name: "Operational Health Diagnostic — Tachimao",
  description:
    "A free 8-minute diagnostic that scores your business across Finance, Sales, Operations, and People, and produces a personalised report with prioritised next moves.",
  url: "https://tachimao.com/diagnostic",
  isPartOf: { "@id": IDS.website },
  publisher: { "@id": IDS.org },
};

export default function DiagnosticPage() {
  return (
    <>
      <Navbar />
      <main id="main" className="relative min-h-screen w-full bg-[var(--sgc-gradient-bg)] pt-28 pb-24 md:pt-36 md:pb-32">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
        />
        <BreadcrumbJsonLd
          crumbs={[
            { name: "Home", path: "/" },
            { name: "Operational Health Diagnostic", path: "/diagnostic" },
          ]}
        />

        <div className="mx-auto max-w-5xl px-6 md:px-10">
          {/* Header */}
          <div className="glass mx-auto max-w-4xl text-center">
            <SectionEyebrow label="DIAGNOSTIC" />
            <h1 className="mt-4 font-fraunces text-4xl font-semibold leading-[1.05] text-[var(--text-primary)] md:text-6xl">
              Free business health check
            </h1>
            <p className="mt-4 font-fraunces text-xl font-medium text-[var(--accent)] md:text-2xl">
              12 questions. 8 minutes. One clear picture.
            </p>
            <p className="mt-3 text-[15px] leading-relaxed text-[var(--text-secondary)] md:text-[16px]">
              See how finance, sales, operations and people score today, and whether your
              UAE business is ready for ERP software. Answer honestly. Your own report
              appears when you finish.
            </p>
          </div>

          {/* Wizard */}
          <div className="glass mx-auto mt-6 max-w-4xl">
            <DiagnosticWizard />
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}