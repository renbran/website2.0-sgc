import Image from "next/image";
import Link from "next/link";
import { NAV_LINKS } from "@/lib/navigation";
import SocialIcons from "./ui/SocialIcons";

// The footer renders on every page: its links are page routes (the same menu as
// the navbar) plus absolute "/#..." links for homepage sections, never bare "#..."
// anchors that only work on the homepage.
const FOOTER_NAV = [
  ...NAV_LINKS.filter((item) => item.href !== "/"),
  { label: "FAQ", href: "/#faq" },
];

export default function Footer() {
  return (
    <footer className="border-t border-[var(--border)] bg-[var(--bar)]">
      {/* Trust grid: the page list takes two of the five columns */}
      <div className="mx-auto max-w-7xl px-6 py-16 md:px-10 lg:px-16">
        <div className="grid gap-10 grid-cols-1 sm:grid-cols-2 lg:grid-cols-5">

          {/* Col 1 — Brand */}
          <div>
            <Link
              href="/"
              aria-label="Tachimao - home"
              className="inline-flex items-center rounded-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]"
            >
              <Image
                src="/images/diamonds/tachimao-nav.png"
                alt="Tachimao"
                width={783}
                height={205}
                className="brand-logo h-10 w-auto object-contain drop-shadow-[0_0_10px_rgba(104,150,220,0.3)]"
              />
            </Link>
            <p className="mt-4 text-[0.82rem] leading-[1.7] text-[var(--sgc-text-muted)]">
              Odoo ERP, accounting services &amp; AI automation.
              Dubai, UAE.
            </p>
          </div>

          {/* Col 2 — Navigate */}
          <div className="lg:col-span-2">
            <p className="mb-4 text-[0.72rem] font-semibold uppercase tracking-[0.18em] text-[var(--sgc-text-muted)]">
              Navigate
            </p>
            <nav aria-label="Footer navigation">
              <ul className="columns-2 gap-8">
                {FOOTER_NAV.map((link) => (
                  <li key={link.label} className="break-inside-avoid">
                    <a
                      href={link.href}
                      className="inline-block py-2 text-[0.85rem] text-[var(--sgc-text-muted)] transition duration-200 hover:text-[var(--accent)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          </div>

          {/* Col 3 — Legal */}
          <div>
            <p className="mb-4 text-[0.72rem] font-semibold uppercase tracking-[0.18em] text-[var(--sgc-text-muted)]">
              Legal
            </p>
            <ul className="space-y-2 text-[0.82rem] leading-[1.7] text-[var(--sgc-text-muted)]">
              <li className="font-medium text-[var(--text-primary)]">Tachimao</li>
              <li>UAE Incorporated · Dubai</li>
              <li>Office 504, Al Hathboor</li>
              <li>Murraqabat Road</li>
              <li>Dubai (AE) · United Arab Emirates</li>
              <li className="pt-1">Data processed per UAE PDPL</li>
            </ul>
          </div>

          {/* Col 4 — Connect */}
          <div>
            <p className="mb-4 text-[0.72rem] font-semibold uppercase tracking-[0.18em] text-[var(--sgc-text-muted)]">
              Connect
            </p>
            <SocialIcons />
            <ul className="mt-5 space-y-1.5 text-[0.78rem] text-[var(--sgc-text-muted)]">
              <li>+971 52 198 5231</li>
              <li>info@tachimao.com</li>
              <li>Dubai, UAE</li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-[var(--border)]">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-6 pb-24 pt-5 text-[0.78rem] text-[var(--sgc-text-muted)] md:flex-row md:pb-5 md:pl-10 md:pr-24">
          <p>© 2026 Tachimao · All prices exclusive of 5% UAE VAT.</p>
          <nav aria-label="Footer legal links" className="flex items-center gap-5">
            <Link href="/privacy" className="inline-block py-2 transition duration-200 hover:text-[var(--accent)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]">Privacy</Link>
            <Link href="/terms" className="inline-block py-2 transition duration-200 hover:text-[var(--accent)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]">Terms</Link>
            <a href="mailto:info@tachimao.com?subject=Compliance%20Enquiry" className="inline-block py-2 transition duration-200 hover:text-[var(--accent)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]">Compliance</a>
          </nav>
        </div>
      </div>
    </footer>
  );
}
