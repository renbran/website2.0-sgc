import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import BreadcrumbJsonLd from "@/components/seo/BreadcrumbJsonLd";
import { JsonLd } from "@/components/JsonLd";
import { serviceSchema, faqSchema, articleSchema, graph } from "@/lib/schema";
import ServiceArticle from "@/components/services/ServiceArticle";

const SLUG = "odoo-real-estate-brokerage-dubai";
const H1 = "What Is the Best ERP Setup for a Dubai Real Estate Brokerage?";
const DESCRIPTION =
  "How Dubai brokerages run deals, commissions and invoicing in Odoo while keeping their CRM. Two client results, published prices and what to check first.";
const DATE = "2026-12-26";

export const metadata: Metadata = {
  title: "Odoo ERP for Real Estate Brokerages Dubai — Tachimao",
  description: DESCRIPTION,
  alternates: { canonical: `/services/${SLUG}` },
  robots: { index: true, follow: true },
  keywords: ["Odoo real estate Dubai", "ERP for real estate brokerage UAE", "brokerage commission software Dubai", "Bitrix Odoo integration", "real estate ERP Dubai", "Odoo brokerage accounting"],
  openGraph: {
    title: H1,
    description: DESCRIPTION,
    url: `https://tachimao.com/services/${SLUG}`,
    type: "article",
    images: ["/opengraph-image"],
  },
  twitter: { card: "summary_large_image", title: H1, description: DESCRIPTION, images: ["/opengraph-image"] },
  other: { datePublished: DATE, dateModified: DATE },
};

const faqs = [
  {
    q: "Do we have to replace Bitrix?",
    a: "No. In both brokerage projects described here, Bitrix stayed for lead capture and Odoo was added for deals, accounting, invoicing and commissions.",
  },
  {
    q: "How long does it take?",
    a: "The 900-agent brokerage project took six to seven weeks, including weekend work because the need was urgent. Your timeline is set in writing during Discovery.",
  },
  {
    q: "How much does it cost?",
    a: "Implementation starts at AED 14,000 for the Foundation tier and AED 24,000 with customization, plus an Annual Maintenance Contract at 20% of the implementation price. A hosted subscription starts at AED 875 a month with five users. Prices exclude 5% VAT.",
  },
  {
    q: "Can we speak to these clients?",
    a: "Yes. Reference calls are arranged under NDA after Discovery. Client names are withheld from public pages.",
  },
];

export default function Page() {
  return (
    <>
      <Navbar />
      <BreadcrumbJsonLd
        crumbs={[
          { name: "Home", path: "/" },
          { name: "Services", path: "/services" },
          { name: "Odoo for Real Estate Brokerages", path: `/services/${SLUG}` },
        ]}
      />
      <JsonLd
        data={graph([
          serviceSchema({ name: "Odoo ERP for real estate brokerages", description: DESCRIPTION, slug: SLUG }),
          faqSchema(faqs),
          articleSchema({
            headline: H1,
            summary: DESCRIPTION,
            slug: SLUG,
            authorName: "Tachimao",
            authorHref: "/about",
            publishedDate: DATE,
            updatedDate: DATE,
          }),
        ])}
      />
      <ServiceArticle
        h1={H1}
        eyebrow="REAL ESTATE BROKERAGE · DUBAI"
        answerBlock="For most Dubai brokerages, the setup that works is to keep the CRM agents already use and add Odoo behind it for deals, invoicing, commissions and accounting. The gain comes from linking each deal to its invoice, payment and commission, because that is where money and time are lost."
        shortAnswer={[
          "A ~900-agent Dubai brokerage recovered AED 72M in uncollected invoices over seven months",
          "A 65-person UAE brokerage reached payback in 2.2 months and cut manual work by 75%",
          "Both kept Bitrix as their CRM; Odoo handled finance and commissions",
        ]}
        sections={[
          {
            question: "Why do brokerages lose money between the deal and the invoice?",
            answer:
              "Deals sit in the CRM, invoices in accounting, and commission splits in a spreadsheet. When nobody can see all three together, invoices go unchased and agents dispute what they are owed.",
            detail:
              "The ~900-agent brokerage had uncollected invoices from 2020 to 2022 deals. Once commissions, invoicing and reconciliation ran in one system, it recovered AED 72 million in seven months and commission disputes fell 90%.",
          },
          {
            question: "What should a brokerage ERP cover?",
            answer:
              "At minimum: a deal record linked to client, property and agent; automatic invoicing; commission rules that calculate on payment; collection follow-up; and accounting set up for UAE VAT and Corporate Tax.",
            detail: "Agent self-service for commission status and live management dashboards remove most of the remaining questions to the finance team.",
          },
          {
            question: "What result can a mid-sized brokerage expect?",
            answer:
              "One example: a 65-person UAE brokerage processed AED 39.89 million in revenue through Odoo in year one and saved AED 1.64 million net, a 445% first-year return. Results depend on how manual the starting point is.",
            detail: "Its 11-person back office was spending about 248 hours a week on repetitive administration before the project.",
          },
          {
            question: "When is Odoo the wrong choice?",
            answer:
              "If you have a handful of agents and few deals a month, a CRM plus basic accounting is cheaper and enough. Odoo starts to pay off when commission splits, collections and reporting take up real staff time.",
          },
          {
            question: "What should you ask any Odoo partner before signing?",
            answer:
              "Ask for a brokerage reference you can call, a fixed price in writing, who owns the code and data, how your commission rules will be tested, and what support costs after go-live.",
          },
        ]}
        comparisonTable={{
          headers: ["Measure", "~900-agent brokerage", "65-person brokerage"],
          rows: [
            ["Main result", "AED 72M invoices recovered in 7 months", "445% first-year ROI"],
            ["Time saved", "Reconciliation time down 80%", "Manual work down 75%"],
            ["Accuracy", "Commission disputes down 90%", "Billing errors down 90%"],
            ["CRM", "Bitrix kept", "Bitrix kept"],
          ],
        }}
        internalLinks={[
          { label: "The AED 72M recovery case study", href: "/case-studies/dubai-brokerage-72m-recovered" },
          { label: "The 445% ROI case study", href: "/case-studies/uae-brokerage-445-roi" },
          { label: "Full pricing", href: "/pricing" },
          { label: "UAE e-invoicing in Odoo", href: "/services/uae-e-invoicing-odoo" },
        ]}
        faqs={faqs}
        authorName="Tachimao"
        authorHref="/about"
        authorCredentials="Practitioner-led · Dubai, UAE · DIEZ Licensed"
        publishedDate={DATE}
        updatedDate={DATE}
      />
      <Footer />
    </>
  );
}
