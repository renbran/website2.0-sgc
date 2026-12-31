"use client";

import Script from "next/script";
import { useRef, useState } from "react";
import GlassCard from "@/components/ui/GlassCard";
import MarketingConsent from "@/components/MarketingConsent";
import { ONBOARDING_FEE, PACKAGES, aed, type PackageCode } from "@/content/accounting-packages";

const inputBase =
  "w-full rounded-lg border border-[var(--border)] bg-[var(--surface-high)] px-4 py-3 text-[0.9rem] text-[var(--text-primary)] placeholder:text-[var(--text-muted)] transition duration-200 focus:outline-none focus:border-[var(--accent-strong)] focus:ring-1 focus:ring-[rgba(104,150,220,0.25)]";
const labelBase = "mb-1.5 block text-[0.72rem] font-semibold uppercase tracking-[0.14em] text-[var(--text-muted)]";

type Turnstile = { render: (el: HTMLElement, o: Record<string, string>) => void; reset: (el: HTMLElement) => void };
const turnstile = () => (window as unknown as { turnstile?: Turnstile }).turnstile;
const TURNSTILE_SITE_KEY = process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY;

export default function AccountingSubscribeForm({
  initialPackage,
  initialCycle,
}: {
  initialPackage: PackageCode;
  initialCycle: "monthly" | "annual";
}) {
  const formRef = useRef<HTMLFormElement>(null);
  const checkRef = useRef<HTMLDivElement>(null);
  const [form, setForm] = useState({
    package: initialPackage as string,
    cycle: initialCycle as string,
    company_name: "",
    contact_name: "",
    email: "",
    mobile: "",
    message: "",
  });
  const [honeypot, setHoneypot] = useState("");
  const [marketing, setMarketing] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [sent, setSent] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const update = (key: keyof typeof form, value: string) => setForm((f) => ({ ...f, [key]: value }));

  async function handleSubmit(e: { preventDefault: () => void }) {
    e.preventDefault();
    setError(null);
    setSubmitting(true);
    const token =
      (formRef.current?.querySelector('input[name="cf-turnstile-response"]') as HTMLInputElement | null)?.value || "";
    try {
      const res = await fetch("/api/accounting/subscribe", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...form, website: honeypot, turnstile_token: token, marketing_consent: marketing }),
      });
      const data = await res.json();
      if (!res.ok || !data.ok) {
        setError(data.error || "Something went wrong. Please try again.");
        // Each check result works once, so a retry needs a new one.
        if (checkRef.current?.childElementCount) turnstile()?.reset(checkRef.current);
        setSubmitting(false);
        return;
      }
      setSent(true);
    } catch {
      setError("We could not reach our server. Please check your connection and try again.");
      setSubmitting(false);
    }
  }

  if (sent) {
    return (
      <GlassCard contentClassName="p-8 md:p-10">
        <div role="status" className="text-center">
          <h2 className="font-fraunces text-2xl font-semibold text-[var(--text-primary)]">
            Thank you. We have your request.
          </h2>
          <p className="mt-3 text-[0.95rem] leading-relaxed text-[var(--text-secondary)]">
            Our team will contact you to talk through what you need. Nothing has been ordered or charged.
          </p>
        </div>
      </GlassCard>
    );
  }

  return (
    <GlassCard contentClassName="p-8 md:p-10">
      {/* Explicit render: onReady runs on every visit, the automatic mode only on the first one. */}
      {TURNSTILE_SITE_KEY && (
        <Script
          src="https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit"
          onReady={() => {
            const box = checkRef.current;
            if (box && !box.childElementCount) turnstile()?.render(box, { sitekey: TURNSTILE_SITE_KEY, theme: "auto" });
          }}
        />
      )}
      <form ref={formRef} onSubmit={handleSubmit} className="space-y-5">
        {error && (
          <p
            role="alert"
            className="rounded-lg border border-[var(--accent-strong)] bg-[var(--accent-faint)] px-4 py-3 text-[0.85rem] text-[var(--accent-copper)]"
          >
            {error}
          </p>
        )}

        <div className="grid gap-5 sm:grid-cols-2">
          <div>
            <label htmlFor="acc-package" className={labelBase}>
              Package <span className="text-[var(--accent)]">*</span>
            </label>
            <select
              id="acc-package"
              className={`${inputBase} appearance-none`}
              value={form.package}
              onChange={(e) => update("package", e.target.value)}
            >
              {PACKAGES.map((p) => (
                <option key={p.code} value={p.code}>
                  {p.name} — {aed(p.monthly)}/month
                </option>
              ))}
            </select>
          </div>
          <div>
            <label htmlFor="acc-cycle" className={labelBase}>
              Billing
            </label>
            <select
              id="acc-cycle"
              className={`${inputBase} appearance-none`}
              value={form.cycle}
              onChange={(e) => update("cycle", e.target.value)}
            >
              <option value="monthly">Monthly</option>
              <option value="annual">Annual prepayment (12 for 11)</option>
            </select>
          </div>
        </div>

        <div className="grid gap-5 sm:grid-cols-2">
          <div>
            <label htmlFor="acc-company" className={labelBase}>
              Company legal name <span className="text-[var(--accent)]">*</span>
            </label>
            <input
              id="acc-company"
              required
              minLength={2}
              maxLength={120}
              autoComplete="organization"
              className={inputBase}
              value={form.company_name}
              onChange={(e) => update("company_name", e.target.value)}
            />
          </div>
          <div>
            <label htmlFor="acc-mobile" className={labelBase}>
              Mobile / WhatsApp <span className="text-[var(--accent)]">*</span>
            </label>
            <input
              id="acc-mobile"
              type="tel"
              required
              minLength={7}
              maxLength={24}
              autoComplete="tel"
              className={inputBase}
              value={form.mobile}
              onChange={(e) => update("mobile", e.target.value)}
            />
          </div>
        </div>

        <div className="grid gap-5 sm:grid-cols-2">
          <div>
            <label htmlFor="acc-contact" className={labelBase}>
              Your name <span className="text-[var(--accent)]">*</span>
            </label>
            <input
              id="acc-contact"
              required
              minLength={2}
              maxLength={80}
              autoComplete="name"
              className={inputBase}
              value={form.contact_name}
              onChange={(e) => update("contact_name", e.target.value)}
            />
          </div>
          <div>
            <label htmlFor="acc-email" className={labelBase}>
              Work email <span className="text-[var(--accent)]">*</span>
            </label>
            <input
              id="acc-email"
              type="email"
              required
              maxLength={254}
              autoComplete="email"
              className={inputBase}
              value={form.email}
              onChange={(e) => update("email", e.target.value)}
            />
          </div>
        </div>

        <div>
          <label htmlFor="acc-message" className={labelBase}>
            What do you need help with?
          </label>
          <textarea
            id="acc-message"
            rows={4}
            maxLength={2000}
            className={inputBase}
            value={form.message}
            onChange={(e) => update("message", e.target.value)}
          />
        </div>

        {/* Honeypot: hidden from people, filled by bots. */}
        <div aria-hidden className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
          <label htmlFor="acc-website">Website</label>
          <input id="acc-website" tabIndex={-1} autoComplete="off" value={honeypot} onChange={(e) => setHoneypot(e.target.value)} />
        </div>

        <p className="border-t border-[var(--border)] pt-5 text-[0.85rem] leading-relaxed text-[var(--text-secondary)]">
          One-time onboarding is {aed(ONBOARDING_FEE)}. Prices exclude 5% VAT. We agree the details with you before you
          pay anything, and work starts once the first payment is made.
        </p>

        <MarketingConsent id="acc-marketing" checked={marketing} onChange={setMarketing} />

        {TURNSTILE_SITE_KEY && <div ref={checkRef} />}

        <div className="pt-2">
          <button
            type="submit"
            disabled={submitting}
            className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-gold-gradient px-6 py-3.5 text-[0.9rem] font-bold text-[var(--bg)] transition duration-300 ease-out hover:shadow-[0_0_22px_rgba(104,150,220,0.35)] disabled:opacity-60"
          >
            {submitting ? "Sending…" : "Ask us to contact you"}
          </button>
          <p className="mt-3 text-[0.75rem] leading-relaxed text-[var(--text-muted)]">
            This is a request, not an order. No card is needed and nothing is charged here.
          </p>
        </div>
      </form>
    </GlassCard>
  );
}
