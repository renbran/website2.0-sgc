import type { Metadata } from "next";
import Link from "next/link";
import RevealOnScroll from "@/components/ui/RevealOnScroll";
import SectionEyebrow from "@/components/ui/SectionEyebrow";
import GoldDrawIn from "@/components/ui/GoldDrawIn";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import BreadcrumbJsonLd from "@/components/seo/BreadcrumbJsonLd";
import { IDS } from "@/lib/schema";

const DESCRIPTION =
  "How Tachimao collects, uses and protects personal data on tachimao.com under UAE PDPL.";

export const metadata: Metadata = {
  title: "Privacy Policy — Tachimao",
  description: DESCRIPTION,
  alternates: { canonical: "/privacy" },
  robots: { index: true, follow: true },
  openGraph: {
    title: "Privacy Policy — Tachimao",
    description: DESCRIPTION,
    url: "https://tachimao.com/privacy",
    type: "website",
    images: ["/opengraph-image"],
  },
  twitter: {
    card: "summary_large_image",
    title: "Privacy Policy — Tachimao",
    description: DESCRIPTION,
    images: ["/opengraph-image"],
  },
  other: {
    datePublished: "2026-07-01",
    dateModified: "2026-09-06",
  },
};

const LAST_UPDATED = "Effective 31 December 2026";

const dataWeCollect = [
  {
    label: "The contact form, website chat and WhatsApp",
    detail:
      "We receive what you write and the contact details you give. An AI assistant reads your message to answer you, and we remove your name, email address and phone number before the AI service sees it as far as we can. A colleague can read the whole conversation.",
  },
  {
    label: "Contact enquiries you send us",
    detail:
      "When you email info@tachimao.com (or use a CTA that opens your mail client), we receive your name, email address, organisation, and the contents of your message. We use these only to reply.",
  },
  {
    label: "Server logs",
    detail:
      "Our hosting provider records standard request metadata: IP address, user-agent, referrer, timestamp, and the resource requested. Logs are kept for 30 days for security and capacity planning, then deleted.",
  },
  {
    label: "Aggregated analytics",
    detail:
      "We use Google Analytics 4, loaded through Google Tag Manager, to count visits and understand which pages and services are used. It reports aggregate statistics only — we never use it to identify you, and we do not run advertising pixels or session-replay tools.",
  },
];

const howWeUseIt = [
  "To respond to your enquiry and provide the services you requested.",
  "To operate, secure, and improve tachimao.com (e.g. diagnosing outages, blocking abuse).",
  "To send you Tachimao news and offers by email, only if you ticked the box for it on one of our forms. We keep the date and the wording of your consent. Every email has an unsubscribe link, and you can also write to privacy@tachimao.com.",
  "To comply with UAE law and respond to lawful requests from public authorities.",
];

const yourRights = [
  "Request a copy of the personal data we hold about you.",
  "Request correction of inaccurate or incomplete data.",
  "Request deletion of your data, subject to our record-keeping obligations.",
  "Withdraw consent at any time, where processing is based on consent.",
  "Lodge a complaint with the UAE Data Office.",
];

const structuredData = {
  "@context": "https://schema.org",
  "@type": "WebPage",
  name: "Privacy Policy — Tachimao",
  url: "https://tachimao.com/privacy",
  inLanguage: "en-AE",
  isPartOf: { "@id": IDS.website },
  publisher: { "@id": IDS.org },
};

export default function PrivacyPage() {
  return (
    <>
      <Navbar />
      <main id="main" className="relative min-h-screen w-full bg-[var(--sgc-gradient-bg)]">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
        />
        <BreadcrumbJsonLd
          crumbs={[
            { name: "Home", path: "/" },
            { name: "Privacy Policy", path: "/privacy" },
          ]}
        />
        <div className="mx-auto max-w-4xl px-4 pt-28 pb-16 md:px-10 md:pt-32 md:pb-24">
          <RevealOnScroll className="glass">
            <SectionEyebrow label="LEGAL" />
            <h1
              style={{ fontFamily: "var(--font-fraunces)" }}
              className="mt-3 text-[clamp(2rem,4.5vw,3.5rem)] font-bold leading-[1.1] text-[var(--sgc-text-primary)]"
            >
              Privacy Policy
            </h1>
            <p
              style={{ fontFamily: "var(--font-mono)" }}
              className="mt-4 text-[0.72rem] uppercase tracking-[0.22em] text-[var(--sgc-text-muted)]"
            >
              {LAST_UPDATED}
            </p>
            <p className="mt-6 text-[0.98rem] leading-[1.75] text-text-secondary">
              This policy explains how{" "}
              <span className="font-semibold text-[var(--sgc-text-primary)]">
                Scholarix Global Consultants FZCO (trading as Tachimao)
              </span>{" "}
              handles personal data collected through{" "}
              <Link
                href="https://tachimao.com"
                className="text-[var(--sgc-cyan)] underline-offset-4 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]"
              >
                tachimao.com
              </Link>{" "}
              and related correspondence. We process data in line with UAE
              Federal Decree-Law No. 45 of 2021 on the Protection of Personal
              Data (PDPL) and its executive regulations.
            </p>
          </RevealOnScroll>

          <GoldDrawIn />

          <PrivacySection
            number="01"
            title="What data we collect"
            intro="We collect the minimum needed to operate the site and respond to enquiries. We do not buy or trade data."
          >
            <ul className="space-y-5">
              {dataWeCollect.map((item) => (
                <li
                  key={item.label}
                  className="rounded-xl border border-[var(--border)] bg-[var(--surface)] p-5"
                >
                  <p
                    style={{ fontFamily: "var(--font-inter)" }}
                    className="text-[0.98rem] font-semibold text-[var(--sgc-text-primary)]"
                  >
                    {item.label}
                  </p>
                  <p className="mt-2 text-[0.92rem] leading-[1.7] text-[var(--sgc-text-muted)]">
                    {item.detail}
                  </p>
                </li>
              ))}
            </ul>
          </PrivacySection>

          <PrivacySection
            number="02"
            title="How we use it"
            intro="Four purposes, narrowly defined."
          >
            <ol className="space-y-3">
              {howWeUseIt.map((item, i) => (
                <li
                  key={i}
                  className="flex items-start gap-4 rounded-xl border border-[var(--border)] bg-[var(--surface)] p-5"
                >
                  <span
                    style={{ fontFamily: "var(--font-mono)" }}
                    className="mt-0.5 inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-[var(--accent-strong)] text-[0.78rem] font-bold text-[var(--accent)]"
                  >
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <p className="text-[0.92rem] leading-[1.7] text-[var(--sgc-text-muted)]">
                    {item}
                  </p>
                </li>
              ))}
            </ol>
          </PrivacySection>

          <PrivacySection
            number="03"
            title="Lawful basis"
            intro="We rely on one or more of the following PDPL grounds for each processing activity: your consent, performance of a contract you have asked us to perform, our legitimate interests in operating a secure service, or compliance with a legal obligation."
          >
            <p className="text-[0.92rem] leading-[1.7] text-[var(--sgc-text-muted)]">
              Where we rely on legitimate interests, we balance them against
              your rights and apply the minimum-data principle. You can ask us
              about the specific basis for any processing at any time.
            </p>
          </PrivacySection>

          <PrivacySection
            number="04"
            title="Sharing and processors"
            intro="We do not sell or rent personal data. We share it only with vetted processors who help us operate the site, and only as much as they need to do their job."
          >
            <ul className="space-y-3 text-[0.92rem] leading-[1.7] text-[var(--sgc-text-muted)]">
              <li>
                <span className="font-semibold text-[var(--sgc-text-primary)]">
                  Hosting & CDN —
                </span>{" "}
                Vercel and a CDN provider host and serve tachimao.com. They
                process request logs on our behalf under written processor
                terms.
              </li>
              <li>
                <span className="font-semibold text-[var(--sgc-text-primary)]">
                  Email delivery —
                </span>{" "}
                Outbound enquiry emails route through a transactional email
                provider for delivery. They receive the email content you
                send.
              </li>
              <li>
                <span className="font-semibold text-[var(--sgc-text-primary)]">
                  Legal —
                </span>{" "}
                If compelled by a lawful UAE order, we will disclose the
                minimum data required to comply.
              </li>
            </ul>
          </PrivacySection>

          <PrivacySection
            number="05"
            title="Retention"
            intro="We keep data only as long as we have a reason to keep it."
          >
            <ul className="space-y-3 text-[0.92rem] leading-[1.7] text-[var(--sgc-text-muted)]">
              <li>
                <span className="font-semibold text-[var(--sgc-text-primary)]">
                  Enquiry correspondence —
                </span>{" "}
                up to 24 months from last contact, then archived or deleted.
              </li>
              <li>
                <span className="font-semibold text-[var(--sgc-text-primary)]">
                  Server logs —
                </span>{" "}
                30 days, then deleted automatically.
              </li>
              <li>
                <span className="font-semibold text-[var(--sgc-text-primary)]">
                  Engagement records —
                </span>{" "}
                for the duration of the engagement plus the UAE statutory
                record-keeping window (typically 7 years for financial
                records).
              </li>
            </ul>
          </PrivacySection>

          <PrivacySection
            number="06"
            title="Your rights under PDPL"
            intro="You can exercise any of these at any time by emailing privacy@tachimao.com."
          >
            <ul className="grid gap-3 sm:grid-cols-2">
              {yourRights.map((right) => (
                <li
                  key={right}
                  className="flex items-start gap-3 rounded-xl border border-[var(--border)] bg-[var(--surface)] p-4"
                >
                  <span
                    aria-hidden
                    className="mt-1.5 inline-block h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--accent)]"
                  />
                  <p className="text-[0.92rem] leading-[1.7] text-[var(--sgc-text-muted)]">
                    {right}
                  </p>
                </li>
              ))}
            </ul>
          </PrivacySection>

          <PrivacySection
            number="07"
            title="International transfers"
            intro="Some of our processors store data outside the UAE. Where we do, we rely on the PDPL transfer mechanisms and put contractual safeguards in place."
          >
            <p className="text-[0.92rem] leading-[1.7] text-[var(--sgc-text-muted)]">
              Hosting is delivered from regions we select for latency and
              redundancy. A current list of regions and safeguards is
              available on request.
            </p>
          </PrivacySection>

          <PrivacySection
            number="08"
            title="Cookies and similar technologies"
            intro="tachimao.com sets no marketing or advertising cookies. Google Analytics 4 sets first-party analytics cookies (_ga, _ga_*) so we can count visits and distinguish returning visitors; we run it in a configuration that does not use the data for advertising or share it with third parties. We also use a single first-party session marker (a 32-byte opaque value) to remember that you have already seen the loading splash, so we don&apos;t re-flash it on every navigation."
          >
            <p className="text-[0.92rem] leading-[1.7] text-[var(--sgc-text-muted)]">
              You can clear the session marker and the analytics cookies via
              your browser&apos;s site-data settings at any time, or block them
              with any content blocker — the site works identically without
              them. Clearing the session marker just means you&apos;ll see the
              splash once on your next visit.
            </p>
          </PrivacySection>

          <PrivacySection
            number="09"
            title="Google user data (app.tachimao.com)"
            intro="This section applies specifically to app.tachimao.com, our Odoo-based workspace for team members and client-portal users. It does not apply to tachimao.com, which does not request Google sign-in or any Google API access."
          >
            <p className="text-[0.92rem] leading-[1.7] text-[var(--sgc-text-muted)]">
              app.tachimao.com offers &quot;Sign in with Google&quot; as one login
              option for its workspace, alongside email/password and passkey
              sign-in. Once signed in, app.tachimao.com can also connect to
              Google Calendar, Google Meet, and Google Drive for the specific,
              narrow purposes below. We request only the following:
            </p>

            <ul className="mt-4 space-y-3 text-[0.92rem] leading-[1.7] text-[var(--sgc-text-muted)]">
              <li>
                <span className="font-semibold text-[var(--sgc-text-primary)]">
                  Sign-in (name, email address, profile photo) —
                </span>{" "}
                requested via the openid, userinfo.email, and userinfo.profile
                scopes, used only to create and authenticate your workspace
                account.
              </li>
              <li>
                <span className="font-semibold text-[var(--sgc-text-primary)]">
                  Calendar (.../auth/calendar.events) —
                </span>{" "}
                used to create, update, and cancel client meeting events on
                your Google Calendar on your behalf.
              </li>
              <li>
                <span className="font-semibold text-[var(--sgc-text-primary)]">
                  Meet (.../auth/meetings.space.created) —
                </span>{" "}
                used only to create and manage the Google Meet
                video-conferencing space attached to a scheduled event. We do
                not access, capture, or record meeting audio or video.
              </li>
              <li>
                <span className="font-semibold text-[var(--sgc-text-primary)]">
                  Drive (.../auth/drive.file) —
                </span>{" "}
                used only to store and retrieve automated database backup
                files that app.tachimao.com itself creates in your Drive. This
                scope cannot see or touch any other file already in your
                Drive.
              </li>
            </ul>

            <p className="mt-4 text-[0.92rem] leading-[1.7] text-[var(--sgc-text-muted)]">
              <span className="font-semibold text-[var(--sgc-text-primary)]">
                Storage and security —
              </span>{" "}
              app.tachimao.com is self-hosted on Tachimao&apos;s own server
              infrastructure, not a third-party cloud platform. Your Google
              profile data and OAuth tokens are stored in the Odoo database on
              that infrastructure, and access is restricted to authorized
              Tachimao administrators. Calendar events and Meet spaces
              created through the app live in your own Google Account, the
              same as if you created them yourself. Backup files created by
              the Drive integration are stored in your connected Google
              Drive, not on our servers.
            </p>

            <p className="mt-4 text-[0.92rem] leading-[1.7] text-[var(--sgc-text-muted)]">
              <span className="font-semibold text-[var(--sgc-text-primary)]">
                Sharing —
              </span>{" "}
              We do not sell Google user data or use it for advertising. Because
              app.tachimao.com is self-hosted, no third-party platform processor
              handles this data on our behalf; it is not shared beyond Tachimao, except if compelled by a lawful UAE order.
            </p>

            <p className="mt-4 text-[0.92rem] leading-[1.7] text-[var(--sgc-text-muted)]">
              <span className="font-semibold text-[var(--sgc-text-primary)]">
                Retention and deletion —
              </span>{" "}
              Google sign-in data is retained for as long as your workspace
              account is active. Calendar events and Meet spaces created
              through the app persist until you or we delete the underlying
              event — deleting it in either Odoo or Google Calendar removes it
              from both. Backup files in Drive are kept until superseded by a
              newer backup or manually deleted by an administrator. If you
              disconnect Google sign-in or your account is deleted, we stop
              creating new Calendar/Meet/Drive data on your behalf.
            </p>

            <p className="mt-4 text-[0.92rem] leading-[1.7] text-[var(--sgc-text-muted)]">
              <span className="font-semibold text-[var(--sgc-text-primary)]">
                Your control —
              </span>{" "}
              You can review or revoke app.tachimao.com&apos;s access to your
              Google account at any time at{" "}
              <a
                href="https://myaccount.google.com/permissions"
                className="text-[var(--sgc-cyan)] underline-offset-4 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]"
              >
                myaccount.google.com/permissions
              </a>
              . To request deletion of data already synced to app.tachimao.com,
              email{" "}
              <a
                href="mailto:privacy@tachimao.com"
                className="text-[var(--sgc-cyan)] underline-offset-4 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]"
              >
                privacy@tachimao.com
              </a>
              .
            </p>

            <p className="mt-4 rounded-xl border border-[var(--border)] bg-[var(--surface)] p-5 text-[0.92rem] leading-[1.7] text-[var(--sgc-text-muted)]">
              <span className="font-semibold text-[var(--sgc-text-primary)]">
                Limited Use disclosure —
              </span>{" "}
              Tachimao&apos;s use and transfer to any other app of
              information received from Google APIs will adhere to the{" "}
              <a
                href="https://developers.google.com/terms/api-services-user-data-policy"
                className="text-[var(--sgc-cyan)] underline-offset-4 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]"
              >
                Google API Services User Data Policy
              </a>
              , including the Limited Use requirements.
            </p>
          </PrivacySection>

          <PrivacySection
            number="10"
            title="Updates to this policy"
            intro="When we change this policy in a material way, we will post a notice on tachimao.com with the new effective date. The previous version is available on request."
          />

          <PrivacySection number="11" title="Contact">
            <p className="text-[0.92rem] leading-[1.7] text-[var(--sgc-text-muted)]">
              Data controller:{" "}
              <span className="font-semibold text-[var(--sgc-text-primary)]">
                Scholarix Global Consultants FZCO
              </span>
              , Office 504, Al Hathboor, Murraqabat Road, Dubai (AE), United Arab Emirates.
            </p>
            <p className="mt-3 text-[0.92rem] leading-[1.7] text-[var(--sgc-text-muted)]">
              Privacy enquiries:{" "}
              <a
                href="mailto:privacy@tachimao.com"
                className="text-[var(--sgc-cyan)] underline-offset-4 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]"
              >
                privacy@tachimao.com
              </a>
            </p>
            <p className="mt-3 text-[0.92rem] leading-[1.7] text-[var(--sgc-text-muted)]">
              See also:{" "}
              <Link
                href="/terms"
                className="text-[var(--sgc-cyan)] underline-offset-4 hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]"
              >
                Terms of Service
              </Link>
            </p>
          </PrivacySection>
        </div>
      </main>
      <Footer />
    </>
  );
}

function PrivacySection({
  number,
  title,
  intro,
  children,
}: {
  number: string;
  title: string;
  intro?: string;
  children?: React.ReactNode;
}) {
  return (
    <RevealOnScroll>
      <section aria-labelledby={`privacy-h-${number}`} className="glass mt-6">
        <div className="flex items-baseline gap-4">
          <span
            style={{ fontFamily: "var(--font-mono)" }}
            className="text-[0.72rem] font-bold uppercase tracking-[0.22em] text-[var(--accent)]"
          >
            {number}
          </span>
          <h2
            id={`privacy-h-${number}`}
            style={{ fontFamily: "var(--font-fraunces)" }}
            className="scroll-mt-28 text-[clamp(1.4rem,2.6vw,2rem)] font-bold leading-[1.15] text-[var(--sgc-text-primary)]"
          >
            {title}
          </h2>
        </div>
        {intro && (
          <p className="mt-3 text-[0.95rem] leading-[1.7] text-[var(--sgc-text-muted)]">
            {intro}
          </p>
        )}
        {children && <div className="mt-5">{children}</div>}
      </section>
    </RevealOnScroll>
  );
}