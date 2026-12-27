import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import BreadcrumbJsonLd from "@/components/seo/BreadcrumbJsonLd";
import { JsonLd } from "@/components/JsonLd";
import { serviceSchema, faqSchema, articleSchema, graph } from "@/lib/schema";
import ServiceArticle from "@/components/services/ServiceArticle";

const SLUG = "independent-odoo-consultant-dubai";
const H1 = "Odoo Partner or Independent Odoo Consultant: Which Is Better?";
const DESCRIPTION =
  "Fixed price or a pack of hours? Compare an Odoo partner with an independent Odoo consultant in Dubai: cost, licences, support and who owns the code.";
const DATE = "2026-12-27";

export const metadata: Metadata = {
  title: "Independent Odoo Consultant Dubai: Fixed Price | Tachimao",
  description: DESCRIPTION,
  alternates: { canonical: `/services/${SLUG}` },
  robots: { index: true, follow: true },
  keywords: ["independent Odoo consultant Dubai", "Odoo partner vs independent consultant", "Odoo fixed price implementation UAE", "Odoo Community implementation Dubai", "Odoo open source UAE", "Odoo support without hour packs"],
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
    q: "Is Tachimao an official Odoo partner?",
    a: "No. Tachimao is an independent Odoo specialist in Dubai. We are not part of Odoo's partner programme and we do not earn commission on Odoo Enterprise licences.",
  },
  {
    q: "Do I need an official partner to use Odoo?",
    a: "No. Odoo Community is open source under the LGPL version 3 licence, so any company may install it, change it and run it. Odoo Enterprise needs a paid subscription from Odoo.",
  },
  {
    q: "Is Odoo Community really free?",
    a: "The software has no licence fee. You still pay for setup, hosting, training and care. Some features, such as Odoo Studio, belong to the paid Enterprise edition.",
  },
  {
    q: "What happens if we stop working with Tachimao?",
    a: "Your system keeps running. It is your own instance on Odoo's open-source core, and the data is yours. Another Odoo developer can take over.",
  },
  {
    q: "What is not covered by the fixed price?",
    a: "Work outside the agreed scope. If you ask for something new, we quote it first and start only after you agree.",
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
          { name: "Independent Odoo Consultant", path: `/services/${SLUG}` },
        ]}
      />
      <JsonLd
        data={graph([
          serviceSchema({ name: "Independent Odoo consulting in Dubai", description: DESCRIPTION, slug: SLUG }),
          faqSchema(faqs),
          articleSchema({
            headline: H1,
            summary: DESCRIPTION,
            slug: SLUG,
            image: "/images/services/honest-talk.webp",
            authorName: "Tachimao",
            authorHref: "/about",
            publishedDate: DATE,
            updatedDate: DATE,
          }),
        ])}
      />
      <ServiceArticle
        h1={H1}
        eyebrow="INDEPENDENT ODOO SPECIALISTS · DUBAI"
        photo={{ name: "honest-talk", alt: "A business owner and a consultant talk at a table with the Dubai skyline behind them" }}
        answerBlock="Choose an independent Odoo consultant if you want a fixed price, open-source software and no pressure to buy licences. Choose an official Odoo partner if you want Odoo Enterprise sold and backed through Odoo's own programme. Either way, check one thing first: are you buying a finished result, or a number of hours?"
        shortAnswer={[
          "Tachimao is independent: fixed price from AED 14,000, agreed in writing",
          "Yearly care is a set fee, 20% of the setup price, not a pack of hours",
          "Odoo Community is open source, with no licence fee",
          "You own the system and the data",
        ]}
        sections={[
          {
            question: "Why do hour packs worry business owners?",
            answer:
              "Because the hours can finish before the work does. When you buy time, you carry the risk. If the job takes longer, you buy more time or you wait.",
            detail:
              "Selling hours is common in this market. Odoo's own Success Packs come in 4, 25, 50, 100 and 200 hours. Hours can suit small tasks. For a full setup, ask what happens on the day they run out.",
          },
          {
            question: "How does a fixed price protect you?",
            answer:
              "You know the cost before we start. We agree the scope in writing, and if our work takes longer than planned, that is our cost, not yours.",
            detail: "New requests are priced separately, and only after you say yes.",
          },
          {
            question: "Why can an independent team be more flexible?",
            photo: { name: "open-source-table", alt: "A group of developers work together on laptops around a wooden table" },
            answer:
              "We have no licence target. Odoo sets its partner levels partly by new Enterprise users each year: 10 for Ready, 75 for Silver and 300 for Gold. We can suggest Community, Enterprise or neither, based on what you need.",
            detail:
              "We can also build on open-source work. The Odoo Community Association lists more than 20,000 Odoo modules made by some 1,600 contributors. Using a tested module often costs less than writing a new one.",
          },
          {
            question: "When is an official partner the better choice?",
            answer:
              "When your company needs Odoo Enterprise with a certified supplier, when a tender asks for partner status, or when you want one contract for licences and services. Many partners do good work, and some also offer fixed prices.",
          },
          {
            question: "What should you ask before you sign with anyone?",
            answer:
              "Is the price fixed or by the hour? What happens when the hours finish? Who owns the custom code? Do we need Enterprise, and why? What does support cost in year two? Can we call a client?",
            detail: "Ask us the same questions. We answer them in writing.",
          },
        ]}
        comparisonTable={{
          headers: ["What to compare", "Tachimao", "Ask any other provider"],
          rows: [
            ["Setup price", "Fixed: AED 14,000 or AED 24,000", "Fixed, or a pack of hours?"],
            ["Support after launch", "Yearly fee: 20% of the setup price", "What if the hours run out?"],
            ["Licences", "Community or Enterprise, no commission for us", "Do you earn on the licence?"],
            ["System and data", "Yours, in your own instance", "Who owns the custom code?"],
            ["Official Odoo partner", "No, independent", "Which level?"],
          ],
        }}
        sources={[
          { label: "Odoo: Success Packs and hours", href: "https://www.odoo.com/pricing-packs" },
          { label: "Odoo: partner levels and requirements", href: "https://www.odoo.com/become-a-partner" },
          { label: "Odoo 19: Community and Enterprise licences", href: "https://www.odoo.com/documentation/19.0/legal/licenses.html" },
          { label: "Odoo: compare editions", href: "https://www.odoo.com/page/editions" },
          { label: "Odoo Community Association", href: "https://odoo-community.org" },
        ]}
        internalLinks={[
          { label: "Construction ERP software for UAE contractors", href: "/services/construction-erp-software-uae" },
          { label: "What Odoo costs in the UAE", href: "/services/odoo-implementation-uae" },
          { label: "Fixing a failed Odoo setup", href: "/services/odoo-implementation-rescue" },
          { label: "Real client results", href: "/case-studies" },
          { label: "Free business health check", href: "/diagnostic" },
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
