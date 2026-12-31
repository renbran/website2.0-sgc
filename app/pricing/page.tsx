import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import CompanyStrip from "@/components/CompanyStrip";
import SectionEyebrow from "@/components/ui/SectionEyebrow";
import PricingPlans from "@/components/layer3/PricingPlans";
import { JsonLd } from "@/components/JsonLd";
import BreadcrumbJsonLd from "@/components/seo/BreadcrumbJsonLd";
import { graph, pricingServiceSchema } from "@/lib/schema";
import { getPricing, type Pricing } from "@/lib/layer3";

export const revalidate = 300;

const TITLE = "Odoo Pricing UAE: Real Estate ERP Software | Tachimao";

const DESCRIPTION =
  "Real estate ERP software for UAE brokerages, hosted and cared for by us. One price per company with five users included. Prices exclude 5% VAT.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: "/pricing" },
  robots: { index: true, follow: true },
  keywords: [
    "Odoo pricing UAE",
    "Odoo implementation cost Dubai",
    "AED 14000 Odoo foundation",
    "Odoo AMC 20 percent UAE",
    "Odoo subscription AED 875",
    "Odoo pricing mid-market Dubai",
    "ERP implementation cost UAE",
    "Odoo implementation with customization AED 24000",
    "Odoo subscription pricing Dubai",
    "UAE mid-market ERP pricing",
  ],
  openGraph: {
    title: TITLE,
    description:
      "Tachimao Odoo pricing for UAE mid-market: Implementation AED 14,000 Foundation or AED 24,000 with customization, mandatory 20%/yr AMC, AED 875/month subscription. Prices exclude 5% UAE VAT.",
    url: "https://tachimao.com/pricing",
    type: "website",
    images: ["/opengraph-image"],
  },
  twitter: {
    card: "summary_large_image",
    title: TITLE,
    description:
      "Tachimao Odoo pricing for UAE mid-market: Implementation AED 14,000, AMC 20%/yr, AED 875/month subscription.",
    images: ["/opengraph-image"],
  },
};

async function loadPricing(): Promise<Pricing | null> {
  try {
    return await getPricing();
  } catch (err) {
    console.error("[pricing] Odoo pricing unavailable:", (err as Error).message);
    return null;
  }
}

export default async function PricingPage() {
  const pricing = await loadPricing();
  return (
    <>
      <JsonLd data={graph([pricingServiceSchema()])} />
      <BreadcrumbJsonLd
        crumbs={[
          { name: "Home", path: "/" },
          { name: "Pricing", path: "/pricing" },
        ]}
      />
      <Navbar />
      <main id="main" className="relative min-h-screen w-full bg-[var(--sgc-gradient-bg)] pt-28 pb-24 md:pt-36 md:pb-32">
        <div className="relative mx-auto max-w-3xl px-6 md:px-10">
          <div className="glass text-center">
            <SectionEyebrow label="PRICING" />
            <h1 className="mt-4 font-fraunces text-4xl font-semibold leading-[1.05] text-[var(--text-primary)] md:text-5xl">
              Real estate ERP software. <span className="text-gold-gradient block pb-1.5">One price. No surprise.</span>
            </h1>
            <p className="mx-auto mt-4 max-w-2xl text-[15px] leading-relaxed text-[var(--text-secondary)] md:text-[16px]">
              Run your UAE brokerage on one Odoo system: deals, invoices, commissions and accounts. Try it free for
              14 days at its own web address. If you like it, choose your plan and pay by bank transfer. We host it and
              look after it.
            </p>
          </div>
          <div className="mt-6">
            {pricing ? (
              <PricingPlans pricing={pricing} />
            ) : (
              <p className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-8 text-center text-[var(--text-secondary)]">
                Pricing is being updated. Please{" "}
                <a className="text-[var(--accent)]" href="/contact">
                  contact us
                </a>{" "}
                for a quote.
              </p>
            )}
          </div>
          <p className="glass glass-note mt-6 text-center text-[0.8rem] leading-relaxed text-[var(--text-muted)]">
            Prices exclude 5% VAT. E-invoicing ready; activation and portal integrations are quoted separately. Data
            migration above 1,000 records is quoted separately.
          </p>
        </div>
        <CompanyStrip />
      </main>
      <Footer />
    </>
  );
}
