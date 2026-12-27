import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import BreadcrumbJsonLd from "@/components/seo/BreadcrumbJsonLd";
import { JsonLd } from "@/components/JsonLd";
import { serviceSchema, faqSchema, articleSchema, graph } from "@/lib/schema";
import ServiceArticle from "@/components/services/ServiceArticle";

const TITLE = "How Much Does Odoo Implementation Cost in the UAE?";
const DESCRIPTION =
  "Odoo implementation in the UAE costs AED 14,000, or AED 24,000 with customization, plus 20% yearly care. Hosted Odoo starts at AED 875 a month.";

export const metadata: Metadata = {
  title: "Odoo Implementation Cost UAE: From AED 14,000 | Tachimao",
  description: DESCRIPTION,
  alternates: { canonical: "/services/odoo-implementation-uae" },
  robots: { index: true, follow: true },
  keywords: [
    "Odoo implementation cost UAE",
    "Odoo ERP Dubai",
    "Odoo implementation price UAE",
    "AED 14000 Odoo foundation",
    "Odoo mid-market UAE",
    "Odoo consultant Dubai",
    "Odoo implementation timeline UAE",
    "Odoo Accounting UAE",
    "Odoo HR payroll WPS UAE",
    "Odoo inventory UAE",
  ],
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: "https://tachimao.com/services/odoo-implementation-uae",
    type: "article",
    images: ["/opengraph-image"],
  },
  twitter: { card: "summary_large_image", title: TITLE, description: DESCRIPTION, images: ["/opengraph-image"] },
  other: {
    datePublished: "2026-09-02",
    dateModified: "2026-12-27",
  },
};

const faqs = [
  {
    q: "Does the AED 14,000 foundation include module licenses?",
    a: "No. The foundation covers Discovery, configuration, UAT, training, and hypercare on the base build. Third-party module licenses, custom app development, and hardware/hosting are scoped and quoted separately per the Commercial Schedule.",
  },
  {
    q: "How long does a typical implementation take?",
    a: "It depends on scope, decided in Discovery. For reference, our signed engagement with a 900-agent Dubai brokerage — Bitrix–Odoo 17 integration, automated commission engine, property management — was delivered in an intensive 6-7 weeks, including weekend work to meet an urgent deadline.",
  },
  {
    q: "Can I cancel the Subscription layer?",
    a: "Yes. The Subscription has no fixed end date and continues until cancelled per your Order Form. Accounts move through defined states (Active, Grace, Read-only, Archive) rather than an abrupt cutoff, and your data is never held hostage on cancellation.",
  },
  {
    q: "Who owns the system and the data after go-live?",
    a: "You do. The platform runs on an open-source Odoo core in your own instance; your data is yours regardless of whether you continue the AMC or Subscription afterward.",
  },
  {
    q: "Are these prices inclusive of VAT?",
    a: "No. All prices are exclusive of 5% UAE VAT, added at invoicing.",
  },
  {
    q: "Why is the AMC mandatory rather than optional?",
    a: "An unmaintained Odoo system decays into the same disconnected, error-prone state clients come to us to fix in the first place. The AMC funds patching, compliance updates, and priority support — go-live doesn't happen without one executed.",
  },
];

export default function OdooImplementationCostPage() {
  return (
    <>
      <Navbar />
      <BreadcrumbJsonLd
        crumbs={[
          { name: "Home", path: "/" },
          { name: "Services", path: "/services" },
          { name: "Odoo Implementation Cost", path: "/services/odoo-implementation-uae" },
        ]}
      />
      <JsonLd
        data={graph([
          serviceSchema({
            name: "Odoo ERP Implementation",
            description: DESCRIPTION,
            slug: "odoo-implementation-uae",
            offers: [
              {
                name: "Implementation Foundation",
                minPrice: "14000",
                currency: "AED",
                description:
                  "Foundation tier: AED 14,000 for a standard setup without customization. Customized tier: AED 24,000, scoped in Discovery.",
              },
              {
                name: "Annual Maintenance Contract (AMC)",
                minPrice: "2800",
                currency: "AED",
                description:
                  "Mandatory Annual Maintenance Contract: 20% of the Implementation price per year, billed annually. From AED 2,800/year on the AED 14,000 Foundation tier, and AED 4,800/year on the AED 24,000 Customized tier. Go-live does not proceed without an executed AMC.",
              },
            ],
          }),
          faqSchema(faqs),
          articleSchema({
            headline: TITLE,
            summary: DESCRIPTION,
            slug: "odoo-implementation-uae",
            authorName: "Tachimao",
            authorHref: "/about",
            publishedDate: "2026-09-02",
            updatedDate: "2026-12-26",
          }),
        ])}
      />
      <ServiceArticle
        eyebrow="ODOO IMPLEMENTATION · PRICING"
        h1={TITLE}
        answerBlock="Odoo implementation at Tachimao costs AED 14,000 for the Foundation tier, a standard setup without customization, or AED 24,000 for the Customized tier, scoped in Discovery. Every implementation carries a mandatory Annual Maintenance Contract priced at 20% of the implementation price per year — fixed, published, no hidden fees."
        shortAnswer={[
          "Foundation tier: AED 14,000, standard setup, fixed price",
          "Customized tier: AED 24,000, customization scoped in Discovery; larger tiers on request",
          "Mandatory AMC: 20% of the implementation price, billed annually",
        ]}
        sections={[
          {
            question: "What's included in the AED 14,000 foundation?",
            answer:
              "Discovery workshops and As-Is/To-Be mapping, Odoo configuration for the scoped module blocks, UAT scripts and user training, a cutover plan, and hypercare after go-live.",
            detail:
              "Excluded: custom app development (quoted separately per scope), hardware, networking or on-prem hosting, and third-party module licenses. These are itemized before you sign, not discovered mid-project.",
          },
          {
            question: "Why does the final price scale with module blocks?",
            answer:
              "Because a finance-only rollout and a finance-plus-CRM-plus-inventory rollout are different builds. Module blocks are scoped and priced in Discovery — the same fixed-price, fixed-timeline discipline applies to whatever set of modules you actually need.",
          },
          {
            question: "Is there a lower-cost option for a smaller team?",
            answer:
              "Yes — the Subscription (Rent) layer, from AED 875/month including five licensed users. It's a hosted platform aimed at smaller deals needing AML screening signal, a secure digital client-intake form, and records/report generation, without a full custom implementation.",
          },
          {
            question: "What does a real deployment actually cost and deliver?",
            answer:
              "A signed 65-person UAE brokerage engagement deployed an end-to-end Odoo ERP and processed AED 39.89 million in brokerage revenue through the system in Year 1, with a 445% first-year ROI and 2.2-month payback.",
            detail: "Full case study and a reference call are available on request after Discovery.",
          },
        ]}
        comparisonTable={{
          headers: ["Layer", "Price", "Billing"],
          rows: [
            ["Implementation: Foundation", "AED 14,000", "One-time, fixed"],
            ["Implementation: Customized", "AED 24,000", "One-time, fixed"],
            ["Annual Maintenance Contract (AMC)", "20% of Implementation price / year", "Annual, mandatory"],
            ["Subscription (Rent)", "AED 875/month minimum (5 users)", "Monthly / quarterly / half-yearly / annual, optional"],
          ],
        }}
        faqs={faqs}
        authorName="Tachimao"
        authorHref="/about"
        authorCredentials="Practitioner-led · Dubai, UAE · DIEZ Licensed"
        publishedDate="2026-09-02"
        updatedDate="2026-12-26"
        internalLinks={[
          { label: "How we fix a failed Odoo implementation", href: "/services/odoo-implementation-rescue" },
          { label: "Which finance tasks can AI automate", href: "/services/ai-automation-finance" },
          { label: "Odoo for real estate brokerages", href: "/services/odoo-real-estate-brokerage-dubai" },
          { label: "Full pricing breakdown", href: "/pricing" },
          { label: "Book a Discovery diagnostic", href: "/diagnostic" },
        ]}
      />
      <Footer />
    </>
  );
}
