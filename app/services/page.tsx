import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import CompanyStrip from "@/components/CompanyStrip";
import BreadcrumbJsonLd from "@/components/seo/BreadcrumbJsonLd";
import { JsonLd } from "@/components/JsonLd";
import { collectionPageSchema, graph } from "@/lib/schema";
import GoldDrawIn from "@/components/ui/GoldDrawIn";
import SectionEyebrow from "@/components/ui/SectionEyebrow";
import LivingCard from "@/components/ui/LivingCard";

const DESCRIPTION =
  "Odoo implementation and support, real estate ERP, UAE e-invoicing, Corporate Tax and AI automation in Dubai. Straight answers, published prices.";

export const metadata: Metadata = {
  title: "Odoo ERP & AI Automation Services in the UAE | Tachimao",
  description: DESCRIPTION,
  alternates: { canonical: "/services" },
  robots: { index: true, follow: true },
  keywords: ["Odoo services UAE", "Odoo ERP implementation Dubai", "Odoo support Dubai", "AI automation services Dubai", "real estate ERP software Dubai", "Odoo e-invoicing UAE", "corporate tax UAE Odoo"],
  openGraph: {
    title: "Odoo ERP & AI Automation Services in the UAE | Tachimao",
    description: DESCRIPTION,
    url: "https://tachimao.com/services",
    type: "website",
    // Route-level `openGraph` replaces (not merges with) the root layout's
    // openGraph object, so the shared /opengraph-image must be re-declared
    // here — otherwise this page silently ships with no social preview image.
    images: ["/opengraph-image"],
  },
  twitter: {
    card: "summary_large_image",
    title: "Odoo ERP & AI Automation Services in the UAE | Tachimao",
    description: DESCRIPTION,
    images: ["/opengraph-image"],
  },
  other: {
    datePublished: "2026-09-02",
    dateModified: "2026-12-27",
  },
};

const SERVICES = [
  {
    slug: "odoo-real-estate-brokerage-dubai",
    question: "What is the best real estate ERP software in Dubai?",
    summary: "Keep your real estate CRM. Add Odoo for deals, invoices and commissions. Two client results, real prices.",
  },
  {
    slug: "construction-erp-software-uae",
    question: "What should construction ERP software do for a UAE contractor?",
    summary: "One BOQ that controls the site store, the subcontractors, the client bill and the retention.",
  },
  {
    slug: "uae-e-invoicing-odoo",
    question: "How do you get Odoo ready for UAE e-invoicing?",
    summary: "The 2027 deadlines, the fines, and what Odoo e-invoicing can and cannot do for you.",
  },
  {
    slug: "odoo-implementation-uae",
    question: "How much does Odoo implementation cost in the UAE?",
    summary: "From AED 14,000 for a standard Odoo setup, with 20% yearly care, or hosted from AED 875 a month.",
  },
  {
    slug: "independent-odoo-consultant-dubai",
    question: "Odoo partner or independent Odoo consultant?",
    summary: "Fixed price or a pack of hours. What each one means for your cost, licences and support.",
  },
  {
    slug: "odoo-implementation-rescue",
    question: "How do you fix a failed Odoo implementation?",
    summary: "Odoo support for broken or half-finished projects. Six steps, from stopping the damage to handing it back.",
  },
  {
    slug: "ai-automation-finance",
    question: "Which accounting and finance tasks can AI automate?",
    summary: "AI reads invoices, sums up documents and sends approvals to the right desk. A person checks the work.",
  },
  {
    slug: "uae-corporate-tax-compliance",
    question: "How do you configure UAE Corporate Tax in Odoo?",
    summary: "0% up to AED 375,000 and 9% above it. How rates, Small Business Relief and free zone income are set up in Odoo.",
  },
  {
    slug: "outsourced-financial-reporting",
    question: "What does outsourced financial reporting cost in Dubai?",
    summary: "No separate monthly fee. Your reports are built into the Odoo setup and kept current every year.",
  },
];

export default function ServicesIndexPage() {
  return (
    <>
      <Navbar />
      <BreadcrumbJsonLd crumbs={[{ name: "Home", path: "/" }, { name: "Services", path: "/services" }]} />
      <JsonLd
        data={graph([
          collectionPageSchema({
            name: "Services",
            description: DESCRIPTION,
            path: "/services",
            items: SERVICES.map((s) => ({ name: s.question, slug: s.slug })),
          }),
        ])}
      />
      <main id="main" className="relative min-h-screen w-full bg-[var(--sgc-gradient-bg)] pt-28 pb-24 md:pt-36 md:pb-32">
        <GoldDrawIn />
        <div className="mx-auto max-w-4xl px-6 md:px-10">
          <div className="glass">
          <SectionEyebrow label="SERVICES" />
          <h1
            style={{ fontFamily: "var(--font-fraunces)" }}
            className="mt-3 text-[clamp(2rem,4.5vw,3.5rem)] font-bold leading-[1.1] text-[var(--sgc-text-primary)]"
          >
            Odoo ERP services in the UAE.{" "}
            <span className="block">Straight answers. Fixed prices.</span>
          </h1>
          <p className="mt-4 max-w-2xl text-[1.05rem] leading-[1.7] text-[var(--sgc-text-muted)]">
            Nine questions UAE companies ask us about Odoo, ERP software, tax and AI automation. Each one
            answered in full, with prices and real client figures.
          </p>

          </div>

          <div className="mt-6 grid gap-4 sm:grid-cols-2">
            {SERVICES.map((s) => (
              <LivingCard key={s.slug}>
                <a
                  href={`/services/${s.slug}`}
                  className="block h-full rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-6 transition duration-300 ease-out hover:-translate-y-[3px] hover:border-[var(--accent-strong)]"
                >
                  <h2
                    style={{ fontFamily: "var(--font-fraunces)" }}
                    className="text-[1.15rem] font-bold text-[var(--sgc-text-primary)]"
                  >
                    {s.question}
                  </h2>
                  <p className="mt-2 text-[0.9rem] leading-[1.6] text-[var(--sgc-text-muted)]">{s.summary}</p>
                  <span className="mt-4 inline-block text-[0.85rem] font-semibold text-[var(--accent)]">
                    Read the answer →
                  </span>
                </a>
              </LivingCard>
            ))}
          </div>
        </div>
        <CompanyStrip />
      </main>
      <Footer />
    </>
  );
}
