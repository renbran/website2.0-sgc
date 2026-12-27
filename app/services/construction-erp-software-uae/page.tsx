import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import BreadcrumbJsonLd from "@/components/seo/BreadcrumbJsonLd";
import { JsonLd } from "@/components/JsonLd";
import { serviceSchema, faqSchema, articleSchema, graph } from "@/lib/schema";
import ServiceArticle from "@/components/services/ServiceArticle";

const SLUG = "construction-erp-software-uae";
const H1 = "What Should Construction ERP Software Do for a UAE Contractor?";
const DESCRIPTION =
  "Construction ERP software for UAE contractors, built on Odoo. BOQ, budget, variations, site store, subcontractors, billing and retention.";
const DATE = "2026-12-27";

export const metadata: Metadata = {
  title: "Construction ERP Software UAE: Odoo | Tachimao",
  description: DESCRIPTION,
  alternates: { canonical: `/services/${SLUG}` },
  robots: { index: true, follow: true },
  keywords: ["construction ERP software UAE", "Odoo construction Dubai", "contractor ERP UAE", "BOQ software Dubai", "subcontractor payment certificate software", "retention tracking construction UAE", "construction budget control software", "variation order software UAE"],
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
    q: "How much does construction ERP software cost in the UAE?",
    a: "With Tachimao, BOQ and client billing cost AED 22,000 to set up, including the Odoo base. The full contractor package costs AED 34,000. Yearly care is 20% of the setup price, so the full package comes to AED 40,800 in the first year. Prices exclude 5% VAT.",
  },
  {
    q: "Can we keep our BOQ in Excel?",
    a: "Your estimator can still price in Excel. The approved BOQ then goes into Odoo, because store issues, subcontractor certificates and client bills are all checked against it.",
  },
  {
    q: "Can our client see the progress?",
    a: "Yes. A client login shows their own project: phase progress, planned dates, site photos and their bills. Subcontractor certificates are not shown.",
  },
  {
    q: "Does it work for a small contractor?",
    a: "If you run one or two small jobs at a time, accounting software and a good spreadsheet may be enough. It starts to pay off with several sites, several subcontractors and retention held on both sides.",
  },
  {
    q: "Does it connect to Primavera or MS Project?",
    a: "Not today. Phases, planned dates and progress are kept in Odoo, but there is no Gantt chart and no live link to Primavera or MS Project. Many contractors keep their planning tool and use Odoo for cost, purchasing and billing.",
  },
  {
    q: "Is VAT on retention handled?",
    a: "Odoo can keep retention apart from the rest of the bill. When VAT on it is due depends on your contract and the tax rules, so your tax adviser should confirm this before setup.",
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
          { name: "Construction ERP Software", path: `/services/${SLUG}` },
        ]}
      />
      <JsonLd
        data={graph([
          serviceSchema({ name: "Construction ERP software on Odoo", description: DESCRIPTION, slug: SLUG }),
          faqSchema(faqs),
          articleSchema({
            headline: H1,
            summary: DESCRIPTION,
            slug: SLUG,
            image: "/images/services/site-model-plans.webp",
            authorName: "Tachimao",
            authorHref: "/about",
            publishedDate: DATE,
            updatedDate: DATE,
          }),
        ])}
      />
      <ServiceArticle
        h1={H1}
        eyebrow="CONSTRUCTION · UAE"
        photo={{ name: "site-model-plans", alt: "An engineer studies building plans beside a model tower and crane while a colleague scans boxes in the store" }}
        answerBlock="Construction ERP software should tie every dirham to the bill of quantities (BOQ). Material leaving the store, work certified to a subcontractor and work billed to the client are all checked against the same list. When they are not, a contractor finds out about the loss after the project is finished."
        shortAnswer={[
          "One BOQ controls the store, the subcontractors and the client bill",
          "Retention and advances are tracked on both sides: what you hold and what is held from you",
          "Start with BOQ and client billing for AED 22,000, or take the full contractor package for AED 34,000",
        ]}
        sections={[
          {
            question: "Where do contractors lose money?",
            answer:
              "In the gaps between site and office. Material is used but not matched to the BOQ. A subcontractor is certified for more than was done. Finished work is billed late. Retention is forgotten after handover.",
            detail:
              "Each gap is small. Across several sites and a year of work, they decide whether the job made a profit.",
          },
          {
            question: "What does the system stop before it costs you?",
            answer:
              "Tachimao has built construction modules on Odoo that say no at the right moment. These checks run by themselves, so nobody has to remember them.",
            table: {
              headers: ["Someone tries to", "The system"],
              rows: [
                ["Order above the budget of a phase", "Stops the order; only an administrator can let it through, on record"],
                ["Issue more material than the BOQ allows", "Refuses the store issue"],
                ["Certify or bill more than the BOQ quantity", "Refuses the certificate or bill"],
                ["Bill a phase with a failed quality check", "Holds it until the defect is fixed"],
                ["Approve a subcontractor certificate too early", "Waits for the consultant's sign-off"],
                ["Hand over with quality checks still open", "Waits until they are closed"],
              ],
            },
          },
          {
            question: "How do budget and variations stay under control?",
            answer:
              "Enter your cost and a markup, and the system sets the tender price. Each phase then shows its budget, what is ordered, what is spent and what is left, including labour and equipment hours.",
            detail:
              "When the client changes the work, you price a variation and print it for signature. Once approved, it updates the BOQ, the contract value and the end date together. An approved BOQ cannot be changed any other way without a new revision.",
          },
          {
            question: "How does client billing with retention work?",
            answer:
              "You type the quantity finished this period. The system works out retention, recovers the advance and prepares the invoice. Nobody rebuilds the sheet every month.",
            table: {
              headers: ["Example: AED 1.2M contract, 20% advance, 5% retention", "Amount before VAT"],
              rows: [
                ["Work done this period", "AED 216,000"],
                ["Less 5% retention", "AED 10,800"],
                ["Less 20% advance recovery", "AED 43,200"],
                ["To invoice now", "AED 162,000"],
              ],
            },
          },
          {
            question: "What happens at handover?",
            answer:
              "The defects period starts and the retention gets its due dates: half at handover, half when the defects period ends. You get a reminder before each date, for your client and for every subcontractor.",
            detail:
              "Bonds, bank guarantees and insurance sit on the project too, with a reminder 30 days before they expire.",
          },
          {
            question: "How much does each module cost?",
            answer:
              "You pay for the parts you need and add the rest later. Take all six contractor modules with the base and you pay AED 34,000 instead of AED 40,000.",
            table: {
              headers: ["Module", "Setup price"],
              rows: [
                ["Odoo base: accounting, purchasing and stock (required)", "AED 14,000"],
                ["Projects, phases and BOQ (required)", "AED 4,000"],
                ["Client billing with advance and retention", "AED 4,000"],
                ["Subcontractors and payment certificates", "AED 4,000"],
                ["Site store with BOQ limits", "AED 4,000"],
                ["Site diary, quality and safety", "AED 4,000"],
                ["Project control: budget, variations, guarantees and handover (needs billing, subcontractors and site store)", "AED 6,000"],
                ["Full contractor package: all of the above", "AED 34,000"],
                ["For developers: project cost plan", "AED 6,000"],
                ["For developers: escrow tracking", "AED 8,000"],
              ],
            },
            detail:
              "One-time prices for one company, using our standard modules, before 5% VAT. Yearly care is 20% of the setup price. If you need something changed to fit your way of working, you get a fixed price for it before we start.",
          },
          {
            question: "What gets recorded on site?",
            answer:
              "The site diary keeps the day: weather, people, machines, work done and problems. Labour hours, equipment, quality checks, safety incidents, drawings and variations sit in the same project.",
            detail:
              "In a dispute about time or money, the diary is often the first thing people ask for. A delay written down the same day is far easier to prove than one remembered a year later.",
          },
          {
            question: "What if we are the developer, not the contractor?",
            photo: { name: "marina-towers", alt: "Finished residential towers in Dubai Marina at blue hour" },
            answer:
              "Then the budget is bigger than the building contract: land, fees, design, marketing and finance. The system compares budget, actual cost and open orders for each project.",
            detail:
              "For off-plan projects it can also follow the escrow account. It works out how much can be released from the money received, the certified progress and the retention. The bank and the authorities still give the approval.",
          },
          {
            question: "Is Odoo's own construction package enough?",
            answer:
              "Sometimes, and it is worth checking first. Odoo offers a toolkit for general contractors and a fuller one for property developers. If your work fits, use it and spend less.",
            detail:
              "Custom work makes sense when you need strict BOQ limits in the store, subcontractor certificates with retention, or reports in the format your consultant asks for. We tell you which of the two you need during Discovery.",
          },
          {
            question: "Has Tachimao done this for a UAE contractor?",
            answer:
              "Yes. A UAE contractor on government infrastructure projects replaced Zoho and spreadsheets with one system. Before that, one incorrect VAT filing had cost AED 10,000 to 12,000 in overpaid tax. The repeat mistake was eliminated.",
            detail: "The client's name stays private. A reference call can be arranged under NDA after Discovery.",
          },
          {
            question: "What should you ask before you sign?",
            answer:
              "Ask to see one real month from start to end: BOQ, material issue, subcontractor certificate, client bill and retention. If a provider can only show slides, keep looking.",
          },
        ]}
        internalLinks={[
          { label: "The government contractor case study", href: "/case-studies/construction-erp-vat-readiness" },
          { label: "Odoo implementation cost in the UAE", href: "/services/odoo-implementation-uae" },
          { label: "Odoo partner or independent consultant", href: "/services/independent-odoo-consultant-dubai" },
          { label: "UAE e-invoicing in Odoo", href: "/services/uae-e-invoicing-odoo" },
          { label: "Full pricing", href: "/pricing" },
        ]}
        faqs={faqs}
        sources={[
          { label: "Odoo: construction toolkit for general contractors and property developers", href: "https://www.odoo.com/industries/construction/general-contractor" },
        ]}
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
