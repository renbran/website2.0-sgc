import type { Metadata } from "next";

const TITLE = "Tachimao — Odoo & AI Automation for UAE Businesses";
const DESCRIPTION =
  "Practitioner-led Odoo ERP and AI implementation for UAE mid-market firms. Finance-led, diagnosis-first, fixed price and timeline.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: "/" },
  robots: { index: true, follow: true },
  keywords: [
    "Odoo implementation UAE",
    "Odoo ERP Dubai",
    "AI finance automation UAE",
    "Odoo rescue Dubai",
    "UAE corporate tax compliance",
    "outsourced financial reporting Dubai",
    "ERP implementation mid-market UAE",
    "Odoo consultant Dubai",
    "UAE mid-market ERP",
    "practitioner-led Odoo UAE",
    "CFO advisory UAE",
    "free operational diagnostic UAE",
  ],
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

// The homepage reads top to bottom as one story: a building with one floor per
// department, one deal moving up through it, what changed for clients, how we work, prices, questions.
// The previous 3D sections stay in components/ and are no longer loaded here.
import "@/styles/home.css";
import BuildingTour from "@/components/home/BuildingTour";
import ClientResults from "@/components/home/ClientResults";
import DealStory from "@/components/home/DealStory";
import { ContactRail, HowWeWork, Prices, Questions, Talk } from "@/components/home/HomeSections";
import ScrollEffects from "@/components/home/ScrollEffects";
import Footer from "@/components/Footer";
import Navbar from "@/components/Navbar";

export default function HomePage() {
  return (
    <main id="main" className="tm-home">
      <Navbar />
      <BuildingTour />
      <DealStory />
      <ClientResults />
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
