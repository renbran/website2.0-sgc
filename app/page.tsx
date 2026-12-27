import type { Metadata } from "next";

const TITLE = "Odoo ERP in Dubai, UAE | ERP Software & AI | Tachimao";
const DESCRIPTION =
  "Odoo ERP for UAE companies: accounting, VAT, e-invoicing, CRM, HR and AI in one system. Fixed price from AED 14,000. Ask once. Know at once.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: "/" },
  robots: { index: true, follow: true },
  keywords: ["Odoo ERP Dubai", "Odoo UAE", "ERP software UAE", "ERP system UAE", "Odoo implementation Dubai", "Odoo consultants in Dubai", "real estate ERP software Dubai", "accounting software UAE", "Odoo e-invoicing UAE", "AI automation Dubai"],
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: "https://tachimao.com",
    type: "website",
    images: ["/opengraph-image"],
  },
  twitter: {
    card: "summary_large_image",
    title: TITLE,
    description: DESCRIPTION,
    images: ["/opengraph-image"],
  },
  other: {
    datePublished: "2026-09-02",
    dateModified: "2026-12-27",
  },
};

// The homepage opens with a story that scrolling plays: one question, six answers, then
// one. After it: how a deal moves through the system, client results, a floor-by-floor
// tour of what we fix, how we work, prices and questions.
// The previous 3D sections stay in components/ and are no longer loaded here.
import "@/styles/home.css";
import "@/styles/evening.css";
import BuildingTour from "@/components/home/BuildingTour";
import ClientResults from "@/components/home/ClientResults";
import DealStory from "@/components/home/DealStory";
import EveningStory from "@/components/home/EveningStory";
import { ContactRail, HowWeWork, Prices, Questions, Talk } from "@/components/home/HomeSections";
import ScrollEffects from "@/components/home/ScrollEffects";
import Footer from "@/components/Footer";
import Navbar from "@/components/Navbar";

export default function HomePage() {
  return (
    <main id="main" className="tm-home">
      <Navbar />
      <EveningStory />
      <DealStory />
      <ClientResults />
      <BuildingTour />
      <HowWeWork />
      <Prices />
      <Questions />
      <Talk />
      <Footer />
      <ContactRail />
      <ScrollEffects />
    </main>
  );
}
