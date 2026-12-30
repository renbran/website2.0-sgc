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
    q: "What does Odoo cost in the first year?",
    a: "With Tachimao, AED 16,800 for a standard setup or AED 28,800 with customization. That is the implementation price plus the first year of care at 20%. Licences, hosting and 5% VAT come on top.",
  },
  {
    q: "Are Odoo licences included in the AED 14,000?",
    a: "No. The price covers the work: planning, setup, testing, training and support after launch. Odoo Enterprise or other paid licences, hosting and custom apps are listed separately in your quote before you sign.",
  },
  {
    q: "How long does an Odoo implementation take?",
    a: "It depends on the scope, which we agree in Discovery. As an example, a 900-agent Dubai brokerage went live in 6 to 7 weeks, with a Bitrix connection, automatic commissions and property management. That was an urgent project and included weekend work.",
  },
  {
    q: "Can I rent Odoo instead of buying a full setup?",
    a: "Yes. The hosted subscription starts at AED 875 a month with five users, plus a one-time AED 4,600 onboarding fee. It has no fixed end date and runs until you cancel under your order form.",
  },
  {
    q: "Who owns the system and the data?",
    a: "You do. The system runs on Odoo's open-source core in your own instance, and your data stays yours if you stop the yearly care or the subscription.",
  },
  {
    q: "Do these prices include VAT?",
    a: "No. UAE VAT of 5% is added on the invoice.",
  },
  {
    q: "Why is yearly care required?",
    a: "Odoo needs updates, fixes and changes when UAE rules change. The yearly fee is 20% of the implementation price and pays for that work and for priority support.",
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
            image: "/images/services/comparing-quotes.webp",
            authorName: "Tachimao",
            authorHref: "/about",
            publishedDate: "2026-09-02",
            updatedDate: "2026-12-27",
          }),
        ])}
      />
      <ServiceArticle
        eyebrow="ODOO IMPLEMENTATION · PRICING"
        h1={TITLE}
        photo={{ name: "comparing-quotes", alt: "A finance manager and an Emirati colleague compare two printed quotes in a Dubai office" }}
        answerBlock="Odoo implementation in the UAE costs AED 14,000 with Tachimao for a standard setup, or AED 24,000 with customization. Yearly care adds 20%. Across the UAE, published guides put small projects between AED 4,000 and AED 60,000, and large ones above AED 150,000. Licences, hosting and VAT are usually separate."
        shortAnswer={[
          "Standard setup: AED 14,000, fixed price",
          "With customization: AED 24,000, scope agreed first",
          "First year with care: AED 16,800 or AED 28,800, before licences, hosting and VAT",
          "Rent instead: from AED 875 a month with five users",
        ]}
        sections={[
          {
            question: "What do other companies in the UAE charge?",
            answer:
              "Prices vary a lot. These are the ranges three UAE Odoo guides published or updated in late 2026. They are estimates written by vendors, not quotes, and each one counts different work.",
            table: {
              headers: ["Company size", "Published range", "Published by"],
              rows: [
                ["Up to 10 users", "AED 4,000 to 7,700", "iVenture"],
                ["1 to 10 users", "AED 8,000 to 20,000", "Penieltech"],
                ["10 to 25 users", "AED 20,000 to 50,000", "Penieltech"],
                ["Small business", "AED 20,000 to 60,000", "SDLC Corp"],
                ["25 to 100 users", "AED 50,000 to 150,000", "Penieltech"],
                ["Several companies or complex links", "AED 150,000 or more", "SDLC Corp"],
              ],
            },
          },
          {
            question: "What will I pay in the first year?",
            photo: { name: "first-year-budget", alt: "A calculator, coins, a pen and an open notebook on a desk" },
            answer:
              "Add the setup and the first year of care. Setup prices leave out licences and hosting. The subscription is hosted and includes five users. All prices are before 5% VAT.",
            table: {
              headers: ["Option", "How it adds up", "First year"],
              rows: [
                ["Standard setup", "AED 14,000 + AED 2,800 care", "AED 16,800"],
                ["With customization", "AED 24,000 + AED 4,800 care", "AED 28,800"],
                ["Hosted subscription, five users", "AED 875 x 12 months + AED 4,600 one-time onboarding fee", "AED 15,100"],
              ],
            },
          },
          {
            question: "What does the AED 14,000 include?",
            answer:
              "Planning workshops, Odoo set up for the modules we agree, testing with your team, user training, a launch plan and close support after you go live.",
            detail:
              "It is a standard setup, without custom features or custom reports. Custom apps, hardware, hosting and paid licences are extra. You see each one in the quote before you sign.",
          },
          {
            question: "What makes an Odoo project cost more?",
            answer:
              "Four things: more modules, custom features, links to other systems, and old data that needs cleaning. Finance alone is a smaller job than finance, sales and stock together.",
            detail:
              "In the UAE, also plan for VAT and Corporate Tax setup, Arabic documents, WPS payroll and e-invoicing.",
          },
          {
            question: "How do I compare two Odoo quotes?",
            answer:
              "Ask both companies the same five questions. Is the price fixed? Are licences and hosting included? Who moves the old data? How much training do we get? What does support cost after launch?",
            detail: "A low price often leaves out data, training or support. Compare the first-year total, not the setup price.",
          },
          {
            question: "Is Odoo worth the cost?",
            answer:
              "It depends on how much manual work you have today. One 65-person UAE brokerage saved AED 1.64 million net in its first year and earned back its cost in 2.2 months.",
            detail:
              "It ran AED 39.89 million of revenue through Odoo that year. If you have only a few staff and few invoices, basic accounting software may be enough.",
          },
        ]}
        comparisonTable={{
          headers: ["Tachimao price", "Amount", "Billing"],
          rows: [
            ["Standard setup (Foundation)", "AED 14,000", "Once, fixed"],
            ["Setup with customization", "AED 24,000", "Once, fixed"],
            ["Yearly care (AMC)", "20% of the setup price", "Yearly, required"],
            ["Hosted subscription", "From AED 875 a month (5 users)", "Optional; monthly to yearly"],
          ],
        }}
        sources={[
          { label: "iVenture: Odoo implementation cost in the UAE, 3 December 2026", href: "https://iventureteam.com/blog/odoo-implementation-cost-uae/" },
          { label: "SDLC Corp: Odoo implementation cost UAE, updated 24 December 2026", href: "https://sdlccorp.com/post/odoo-implementation-cost-uae/" },
          { label: "Penieltech: Odoo software price in Dubai, updated 25 November 2026", href: "https://www.penieltech.com/blog/odoo-software-price-dubai/" },
          { label: "Odoo: official licence plans", href: "https://www.odoo.com/pricing" },
        ]}
        faqs={faqs}
        authorName="Tachimao"
        authorHref="/about"
        authorCredentials="Practitioner-led · Dubai, UAE · DIEZ Licensed"
        publishedDate="2026-09-02"
        updatedDate="2026-12-27"
        internalLinks={[
          { label: "Construction ERP software for UAE contractors", href: "/services/construction-erp-software-uae" },
          { label: "How we fix a failed Odoo implementation", href: "/services/odoo-implementation-rescue" },
          { label: "Odoo partner or independent consultant", href: "/services/independent-odoo-consultant-dubai" },
          { label: "UAE e-invoicing in Odoo", href: "/services/uae-e-invoicing-odoo" },
          { label: "Odoo for real estate brokerages", href: "/services/odoo-real-estate-brokerage-dubai" },
          { label: "Full pricing breakdown", href: "/pricing" },
          { label: "Book a Discovery diagnostic", href: "/diagnostic" },
        ]}
      />
      <Footer />
    </>
  );
}
