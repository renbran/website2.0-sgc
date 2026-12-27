import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import BreadcrumbJsonLd from "@/components/seo/BreadcrumbJsonLd";
import { JsonLd } from "@/components/JsonLd";
import { serviceSchema, faqSchema, articleSchema, graph } from "@/lib/schema";
import ServiceArticle from "@/components/services/ServiceArticle";

const SLUG = "uae-e-invoicing-odoo";
const H1 = "How Do You Get Odoo Ready for UAE E-Invoicing?";
const DESCRIPTION =
  "UAE e-invoicing starts 1 January 2027 for revenue of AED 50M or more, and 1 July 2027 below it. See the fines, the exclusions and the Odoo setup.";
const DATE = "2026-12-27";

export const metadata: Metadata = {
  title: "Odoo E-Invoicing UAE: 2027 Dates, Fines, Setup | Tachimao",
  description: DESCRIPTION,
  alternates: { canonical: `/services/${SLUG}` },
  robots: { index: true, follow: true },
  keywords: ["UAE e-invoicing Odoo", "UAE e-invoicing 2027", "PINT AE Odoo", "accredited service provider UAE", "e-invoicing penalties UAE", "Cabinet Decision 173 of 2026"],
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
    q: "Is a PDF invoice an e-invoice in the UAE?",
    a: "No. The Ministry of Finance states that PDFs, Word documents, images, scanned copies and emails are not e-invoices. An e-invoice is structured data exchanged through Accredited Service Providers.",
  },
  {
    q: "Do smaller businesses need to comply?",
    a: "Yes, on a later date. Businesses with revenue below AED 50 million must appoint an Accredited Service Provider by 31 March 2027 and implement by 1 July 2027. Persons engaged only in business-to-consumer sales are outside the mandate until the Minister decides otherwise.",
  },
  {
    q: "Does Odoo send invoices to the Federal Tax Authority?",
    a: "Not directly. Odoo 19 documentation says Odoo generates the PINT AE document and hands it to an Accredited Service Provider, which exchanges it over Peppol and reports it to the Authority.",
  },
  {
    q: "Are transactions inside a VAT group covered?",
    a: "They are excluded for 24 months from 1 January 2027, under Ministerial Decision 243 of 2025 as amended.",
  },
  {
    q: "Is Tachimao an Accredited Service Provider?",
    a: "No. Tachimao is the system integrator. We customize the Odoo e-invoicing module and connect it to the Accredited Service Provider you appoint. The Ministry publishes the list of accredited providers.",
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
          { name: "UAE E-Invoicing in Odoo", path: `/services/${SLUG}` },
        ]}
      />
      <JsonLd
        data={graph([
          serviceSchema({ name: "UAE e-invoicing readiness in Odoo", description: DESCRIPTION, slug: SLUG }),
          faqSchema(faqs),
          articleSchema({
            headline: H1,
            summary: DESCRIPTION,
            slug: SLUG,
            image: "/images/services/last-paper-invoices.webp",
            authorName: "Tachimao",
            authorHref: "/about",
            publishedDate: DATE,
            updatedDate: DATE,
          }),
        ])}
      />
      <ServiceArticle
        h1={H1}
        eyebrow="UAE E-INVOICING · ODOO"
        photo={{ name: "last-paper-invoices", alt: "An accountant lifts the last paper invoices from a tray while a colleague works on a laptop" }}
        answerBlock="Getting Odoo ready for UAE e-invoicing takes three things: appoint an Accredited Service Provider, configure Odoo to produce invoices in the PINT AE format, and clean the customer and tax data those invoices carry. Businesses with revenue of AED 50 million or more must be live by 1 January 2027; smaller businesses by 1 July 2027."
        shortAnswer={[
          "Revenue of AED 50M or more: provider appointed by 30 October 2026, live by 1 January 2027",
          "Revenue below AED 50M: provider appointed by 31 March 2027, live by 1 July 2027",
          "Not implementing costs AED 5,000 at first, then AED 5,000 a month, capped at AED 50,000 in 12 months",
        ]}
        sections={[
          {
            question: "What are the current e-invoicing fines?",
            answer:
              "Cabinet Decision 173 of 2026 sets them. Failing to implement the system or appoint a provider: AED 5,000 for the first instance and AED 5,000 for each further month or part month, up to AED 50,000 in any 12 consecutive months. Failing to issue an e-invoice or e-credit note: AED 100 each, up to AED 5,000 per calendar month for each type.",
            detail:
              "Failing to tell your provider about changes to your registered data costs AED 250 a day, up to AED 5,000 per calendar month. This decision repealed Cabinet Decision 106 of 2025, so guides that still quote AED 1,000 a day are out of date.",
          },
          {
            question: "How quickly must an e-invoice be issued?",
            answer:
              "Within 14 business days of the transaction date, which is the earlier of the transaction or the payment. VAT-registered issuers must follow the timeline in the VAT Law instead.",
            detail: "The 14-day period was changed to business days by Ministerial Decision 197 of 2026, issued on 28 September 2026.",
          },
          {
            question: "Which transactions are excluded?",
            answer:
              "Main exclusions are sovereign government activity, international passenger flights with an e-ticket, VAT-exempt and zero-rated financial services, board member duties, and business carried out by an individual who is not a taxable person.",
            detail:
              "Two exclusions are temporary, at 24 months each: international air cargo under an airway bill, and transactions between members of the same VAT group.",
          },
          {
            question: "What does Odoo do, and what does the provider do?",
            answer:
              "Odoo 19 generates the invoice in the UAE PINT AE format. Your Accredited Service Provider validates it, exchanges it with the buyer's provider over Peppol and reports it to the Federal Tax Authority. You need both.",
          },
          {
            question: "Which providers can Odoo connect to?",
            answer:
              "Odoo 19 has a ready connection to ClearTax. Other providers can be connected with custom work. So check the connection before you sign with a provider, not after.",
            detail: "Ask the provider three things: do you connect to my Odoo version, what does each invoice cost, and who fixes a rejected invoice?",
          },
          {
            question: "Do I need an e-invoicing consultant for Odoo?",
            answer:
              "Not always. If your invoices are simple and your provider already connects to Odoo, your own team may manage. Get help if you have custom invoices, several companies, many credit notes, or tax codes nobody has checked.",
          },
          {
            question: "What does Tachimao do?",
            answer:
              "We are the system integrator. We customize the Odoo e-invoicing module to your invoice types, tax codes and approval steps, connect it to the Accredited Service Provider you choose, and test the full route before you go live.",
            detail: "We do not transmit invoices to the Federal Tax Authority ourselves. That is the provider's role, and you contract with the provider directly.",
          },
          {
            question: "What should be fixed in Odoo first?",
            photo: { name: "paper-or-laptop", alt: "A tall stack of paper invoices beside a laptop" },
            answer:
              "Start with data. Check that every business customer has a correct tax registration number and address, that each tax code maps to the right VAT treatment, and that credit notes always reference the original invoice. Then connect the provider and test before going live.",
            detail:
              "The buyer's side matters as well. Recipients must also appoint a provider and process incoming e-invoices, so supplier bills need a tested route into Odoo.",
          },
          {
            question: "What if the deadline has already passed for us?",
            answer:
              "Appoint a provider now. The fine for not implementing is charged per month or part month, so each month of delay adds AED 5,000 until the 12-month cap is reached.",
          },
        ]}
        comparisonTable={{
          headers: ["Who", "Appoint a provider by", "Go live by"],
          rows: [
            ["Revenue of AED 50 million or more", "30 October 2026", "1 January 2027"],
            ["Revenue below AED 50 million", "31 March 2027", "1 July 2027"],
            ["Government entities", "31 March 2027", "1 October 2027"],
          ],
        }}
        sources={[
          { label: "UAE Ministry of Finance: e-invoicing", href: "https://mof.gov.ae/en/about-us/initiatives/einvoicing/" },
          { label: "Cabinet Decision 173 of 2026 on violations and penalties", href: "https://mof.gov.ae/wp-content/uploads/2026/10/Cabinet-Decision-No.-173-of-2026-On-the-Violations-and-Administrative-Penalties-Resulting-from-Violation-of-the-Legislation-Regulating-the-Electronic-Invoicing-System_En.pdf" },
          { label: "Ministerial Decision 243 of 2025, consolidated with its 2026 amendments", href: "https://mof.gov.ae/wp-content/uploads/2026/12/Ministerial-Decision-No.-243-of-2025-and-its-amendments-%E2%80%93-Consolidated-version-En.pdf" },
          { label: "Ministerial Decision 66 of 2026 on the first-phase dates", href: "https://mof.gov.ae/wp-content/uploads/2026/05/Ministerial-Resolution-No.-66-of-2026-Amending-Certain-Provisions-of-Ministerial-Resolution-No.-244-of-2025-Regarding-the-Implementation-of-the-Electronic-Invoicing-System-En-20260514.pdf" },
          { label: "KPMG: implementation phases under Ministerial Decision 244 of 2025", href: "https://kpmg.com/us/en/taxnewsflash/news/2025/10/uae-framework-scope-implementation-e-invoicing-system.html" },
          { label: "Odoo 19 documentation: United Arab Emirates", href: "https://www.odoo.com/documentation/19.0/applications/finance/fiscal_localizations/united_arab_emirates.html" },
        ]}
        internalLinks={[
          { label: "UAE Corporate Tax in Odoo", href: "/services/uae-corporate-tax-compliance" },
          { label: "Odoo partner or independent consultant", href: "/services/independent-odoo-consultant-dubai" },
          { label: "What an Odoo implementation costs", href: "/services/odoo-implementation-uae" },
          { label: "Fixing a failed Odoo setup", href: "/services/odoo-implementation-rescue" },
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
