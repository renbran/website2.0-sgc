import { WhatsAppIcon } from "@/components/ui/SocialIcons";
import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import CompanyStrip from "@/components/CompanyStrip";
import ContactForm from "@/components/contact/ContactForm";
import SectionEyebrow from "@/components/ui/SectionEyebrow";
import BreadcrumbJsonLd from "@/components/seo/BreadcrumbJsonLd";
import { ORG } from "@/content/canonical-facts";

const DESCRIPTION =
  "Call, WhatsApp or email us, or let us come to you in Dubai. Tell our Odoo ERP consultants what slows you down, and get a straight answer in one business day.";

export const metadata: Metadata = {
  title: "Talk to Odoo ERP Consultants in Dubai | Tachimao",
  description: DESCRIPTION,
  alternates: { canonical: "/contact" },
  robots: { index: true, follow: true },
  keywords: [
    "contact Tachimao",
    "Odoo consultant Dubai contact",
    "book founder call UAE",
    "finance operations audit Dubai",
    "Odoo implementation inquiry UAE",
    "Dubai ERP consultant",
    "AI automation enquiry UAE",
    "Tachimao WhatsApp",
    "UAE mid-market ERP contact",
    "CFO advisory contact Dubai",
  ],
  openGraph: {
    title: "Talk to Odoo ERP Consultants in Dubai | Tachimao",
    description: DESCRIPTION,
    url: "https://tachimao.com/contact",
    type: "website",
    images: ["/opengraph-image"],
  },
  twitter: {
    card: "summary_large_image",
    title: "Talk to Odoo ERP Consultants in Dubai | Tachimao",
    description: DESCRIPTION,
    images: ["/opengraph-image"],
  },
  other: {
    datePublished: "2026-09-02",
    dateModified: "2026-12-27",
  },
};

const WHATSAPP_NUMBER = "971563905772";

const contactChannels = [
  {
    label: "Email",
    value: "info@tachimao.com",
    href: "mailto:info@tachimao.com?subject=Contact%20Enquiry",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="h-5 w-5">
        <path strokeLinecap="round" strokeLinejoin="round" d="M21.75 6.75v10.5a2.25 2.25 0 01-2.25 2.25h-15a2.25 2.25 0 01-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0019.5 4.5h-15a2.25 2.25 0 00-2.25 2.25m19.5 0v.243a2.25 2.25 0 01-1.07 1.916l-7.5 4.615a2.25 2.25 0 01-2.36 0L3.32 8.91a2.25 2.25 0 01-1.07-1.916V6.75" />
      </svg>
    ),
  },
  {
    label: "WhatsApp",
    value: "+971 56 390 5772",
    href: `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent("Hi Tachimao, I'd like to discuss a project.")}`,
    icon: (
      <WhatsAppIcon size={20} aria-hidden />
    ),
  },
  {
    label: "Phone",
    value: "+971 56 390 5772",
    href: "tel:+971563905772",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="h-5 w-5">
        <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 6.75c0 8.284 6.716 15 15 15h2.25a2.25 2.25 0 002.25-2.25v-1.372c0-.516-.351-.966-.852-1.091l-4.423-1.106c-.44-.11-.902.055-1.173.417l-.97 1.293c-.282.376-.769.542-1.21.38a12.035 12.035 0 01-7.143-7.143c-.162-.441.004-.928.38-1.21l1.293-.97c.363-.271.527-.734.417-1.173L6.963 3.102a1.125 1.125 0 00-1.091-.852H4.5A2.25 2.25 0 002.25 4.5v2.25z" />
      </svg>
    ),
  },
];

const whereWeWork = [
  "Tachimao",
  ORG.visits,
];

export default function ContactPage() {
  return (
    <>
      <Navbar />
      <BreadcrumbJsonLd
        crumbs={[
          { name: "Home", path: "/" },
          { name: "Contact", path: "/contact" },
        ]}
      />
      <main id="main" className="relative min-h-screen w-full bg-[var(--sgc-gradient-bg)] pt-28 pb-24 md:pt-36 md:pb-32">
        {/* Subtle radial gold wash */}
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              "radial-gradient(circle at 50% 0%, rgba(104,150,220,0.06) 0%, transparent 55%)",
          }}
        />

        <div className="relative mx-auto max-w-6xl px-6 md:px-10">
          {/* ── Header ── */}
          <div className="glass mx-auto max-w-3xl text-center">
            <SectionEyebrow label="CONTACT" />
            <h1 className="mt-4 font-fraunces text-4xl font-semibold leading-[1.05] text-[var(--text-primary)] md:text-5xl lg:text-6xl">
              Talk to an Odoo consultant in Dubai.{" "}
              <span className="text-gold-gradient block pb-1.5">Get a straight answer.</span>
            </h1>
            <p className="mt-4 max-w-2xl mx-auto text-[15px] leading-relaxed text-[var(--text-secondary)] md:text-[16px]">
              Tell us what is broken, or what you want to build. We will say honestly
              whether Odoo, accounting support or AI automation can help, and what it
              would cost.
            </p>
          </div>

          {/* ── Two-column layout: Form + Contact info ── */}
          <div className="mt-8 grid gap-8 lg:grid-cols-5">
            {/* Form — 3 columns */}
            <div className="lg:col-span-3">
              <ContactForm />
            </div>

            {/* Sidebar — 2 columns */}
            <div className="lg:col-span-2 flex flex-col gap-6">
              {/* Contact channels */}
              <div className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-6">
                <h2 className="text-[0.72rem] font-semibold uppercase tracking-[0.18em] text-[var(--text-muted)]">
                  Reach us directly
                </h2>
                <ul className="mt-4 space-y-4">
                  {contactChannels.map((ch) => (
                    <li key={ch.label}>
                      <a
                        href={ch.href}
                        target={ch.href.startsWith("http") ? "_blank" : undefined}
                        rel={ch.href.startsWith("http") ? "noreferrer noopener" : undefined}
                        className="group flex items-center gap-3 text-[var(--text-secondary)] transition duration-200 hover:text-[var(--accent)]"
                      >
                        <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-[var(--border)] bg-[var(--surface-high)] text-[var(--accent)] transition duration-200 group-hover:border-[var(--accent-strong)]">
                          {ch.icon}
                        </span>
                        <span className="min-w-0">
                          <span className="block text-[0.72rem] font-semibold uppercase tracking-[0.12em] text-[var(--text-muted)]">
                            {ch.label}
                          </span>
                          <span className="block truncate text-[0.9rem] font-medium text-[var(--text-primary)]">
                            {ch.value}
                          </span>
                        </span>
                      </a>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Where we work */}
              <div className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-6">
                <h2 className="text-[0.72rem] font-semibold uppercase tracking-[0.18em] text-[var(--text-muted)]">
                  Where we work
                </h2>
                <address className="not-italic mt-3 space-y-1">
                  {whereWeWork.map((line, i) => (
                    <p
                      key={i}
                      className={`text-[0.9rem] leading-relaxed ${
                        i === 0
                          ? "font-semibold text-[var(--text-primary)]"
                          : "text-[var(--text-secondary)]"
                      }`}
                    >
                      {line}
                    </p>
                  ))}
                </address>
              </div>

              {/* Business hours */}
              <div className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-6">
                <h2 className="text-[0.72rem] font-semibold uppercase tracking-[0.18em] text-[var(--text-muted)]">
                  Business hours
                </h2>
                <div className="mt-3 space-y-2 text-[0.9rem] text-[var(--text-secondary)]">
                  <div className="flex justify-between">
                    <span>Monday – Saturday</span>
                    <span className="font-medium text-[var(--text-primary)]">9:00 AM – 6:00 PM</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Sunday</span>
                    <span className="text-[var(--text-muted)]">Closed</span>
                  </div>
                </div>
                <p className="mt-3 text-[0.78rem] leading-relaxed text-[var(--text-muted)]">
                  All times are GST (UTC+4). You can message us on WhatsApp
                  any time, 24/7.
                </p>
              </div>
            </div>
          </div>
        </div>
        <CompanyStrip />
      </main>
      <Footer />
    </>
  );
}
