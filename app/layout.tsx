import type { Metadata } from "next";
import Script from "next/script";
import { Inter, Fraunces, JetBrains_Mono } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import LenisProvider from "@/components/LenisProvider";
import LoadingScreen from "@/components/LoadingScreen";
import TidalCursor from "@/components/ui/tidal-cursor";
import ThemeProvider from "@/components/ThemeProvider";
import { THEME_INIT_SCRIPT } from "@/lib/theme";
import { JsonLd } from "@/components/JsonLd";
import { GTM_ENABLED, GTM_ID } from "@/lib/analytics";
import { organizationSchema, localBusinessSchema, websiteSchema, graph } from "@/lib/schema";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const fraunces = Fraunces({
  subsets: ["latin"],
  variable: "--font-fraunces",
  display: "swap",
  axes: ["opsz"],
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  display: "swap",
});

export const viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover" as const,
  themeColor: "#071229",
};

export const metadata: Metadata = {
  metadataBase: new URL("https://tachimao.com"),
  title: "Tachimao — Odoo & AI for UAE Mid-Market in Dubai",
  description:
    "Practitioner-led Odoo ERP and AI implementation for UAE mid-market firms in Dubai. Finance-led, diagnosis-first, fixed price and timeline.",
  alternates: {
    canonical: "/",
  },
  appleWebApp: {
    title: "Tachimao",
    statusBarStyle: "black-translucent",
  },
  keywords: [
    "Odoo implementation UAE",
    "ERP consultants Dubai",
    "AI finance automation",
    "CFO advisory UAE",
    "UAE mid-market ERP",
    "corporate tax compliance UAE",
    "Odoo rescue audit",
  ],
  robots: { index: true, follow: true },
  openGraph: {
    title: "Tachimao — The Odoo Firm Your CFO Would Have Founded",
    description:
      "Practitioner-led Odoo ERP and AI implementation. Led by people who have sat in UAE finance chairs. Fixed price. Fixed timeline.",
    type: "website",
    locale: "en_AE",
    url: "https://tachimao.com",
  },
  twitter: {
    card: "summary_large_image",
    title: "Tachimao",
    description:
      "UAE-based, finance-credentialed Odoo + AI implementation firm. We've sat in your finance chair.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  // Google Tag Manager, env-driven via NEXT_PUBLIC_GTM_ID. GA4 lives inside
  // the container as a Configuration tag, so the browser downloads exactly one
  // analytics script (gtm.js) — this file never loads gtag.js directly, which
  // is what keeps pageviews from double-counting. Unset or "off" = analytics
  // disabled, which is the shipping default: a clone without the env var
  // renders with no third-party script at all.
  const gtmSnippet = GTM_ENABLED
    ? `(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src='https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);})(window,document,'script','dataLayer','${GTM_ID}');`
    : null;
  return (
    <html lang="en-AE" id="top" suppressHydrationWarning>
      <head>
        {/* Site-wide entity graph — Organization (legal entity, DIEZ
            registered address, trade license) + LocalBusiness/ProfessionalService
            (operating office, Murraqabat Road address, hours, parentOrganization →
            org) + WebSite. Stable @id values (lib/schema.ts) let per-page
            nodes (Service, BreadcrumbList, FAQPage) reference these via
            @id only. Two nodes exist because Google LocalBusiness requires
            a single PostalAddress — registering and operating addresses
            therefore must live on separate entities, linked by
            parentOrganization. */}
        <JsonLd data={graph([organizationSchema(), localBusinessSchema(), websiteSchema()])} />
        <link rel="icon" href="/favicon.ico" />
        {/* Pre-hydration theme sync — runs before first paint so there is no
            flash of the wrong theme while React hydrates. */}
        <Script id="theme-init" strategy="beforeInteractive">
          {THEME_INIT_SCRIPT}
        </Script>
        {gtmSnippet ? (
          <Script
            id="gtm-init"
            strategy="afterInteractive"
            dangerouslySetInnerHTML={{ __html: gtmSnippet }}
          />
        ) : null}
        <link rel="preconnect" href="https://res.cloudinary.com" />
        <link rel="dns-prefetch" href="https://res.cloudinary.com" />
      </head>
      <body
        className={`${inter.variable} ${fraunces.variable} ${jetbrainsMono.variable} antialiased`}
      >
        {/* GTM <noscript> fallback: covers the no-JS case. frame-src in the
            CSP must allow www.googletagmanager.com for this to load. */}
        {GTM_ENABLED ? (
          <noscript>
            <iframe
              src={`https://www.googletagmanager.com/ns.html?id=${GTM_ID}`}
              height="0"
              width="0"
              style={{ display: "none", visibility: "hidden" }}
              title="Google Tag Manager"
            />
          </noscript>
        ) : null}
        {/* Skip-to-content: a11y win for keyboard/screen-reader users past the
            fixed nav. Sits as the first focusable element in <body>. */}
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[10000] focus:rounded-md focus:bg-[var(--bg)] focus:px-4 focus:py-2 focus:text-[var(--accent)] focus:outline-none focus:ring-2 focus:ring-[var(--accent)]"
        >
          Skip to content
        </a>

        {/* No-JS fallback: hero bails to client-side rendering, so without JS
            the visitor would see only the splash. Show the brand and the
            discovery CTA so no-JS visitors can still reach contact. This
            markup is identical on every route, so it deliberately carries no
            <h1> — each page's real <h1> stays the only one in the document. */}
        <noscript>
          <div
            style={{
              padding: "6rem 1.5rem 4rem",
              maxWidth: "640px",
              margin: "0 auto",
              color: "#EAEEF4",
              fontFamily: "var(--font-fraunces, Georgia, serif)",
            }}
          >
            <p
              style={{
                fontFamily: "var(--font-mono, 'JetBrains Mono', monospace)",
                fontSize: "0.7rem",
                letterSpacing: "0.32em",
                color: "#8BAFE4",
                textTransform: "uppercase",
                marginBottom: "0.75rem",
              }}
            >
              Tachimao
            </p>
            <p style={{ fontSize: "clamp(1.5rem, 4vw, 2.25rem)", lineHeight: 1.1, margin: "0 0 1rem", fontWeight: 700 }}>
              Practitioner-Led Odoo &amp; AI for UAE Mid-Market
            </p>
            <p style={{ fontSize: "1rem", lineHeight: 1.6, color: "var(--text-secondary)" }}>
              Finance and systems practitioners implementing Odoo ERP and AI for finance, ops, and
              compliance in Dubai-based mid-market firms. Fixed price. Fixed
              timeline. Email or WhatsApp us below.
            </p>
            <p style={{ marginTop: "1.5rem" }}>
              <a
                href="mailto:info@tachimao.com"
                style={{ color: "#8BAFE4", textDecoration: "underline" }}
              >
                Email info@tachimao.com
              </a>
              {" · "}
              <a
                href="https://wa.me/971521985231"
                style={{ color: "#8BAFE4", textDecoration: "underline" }}
              >
                WhatsApp +971 52 198 5231
              </a>
            </p>
          </div>
        </noscript>

        <ThemeProvider>
          <LenisProvider>
            <LoadingScreen />
            <TidalCursor goldTone="champagne" />
            {children}
          </LenisProvider>
        </ThemeProvider>
        <Analytics />
      </body>
    </html>
  );
}
