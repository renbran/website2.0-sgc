import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import SectionEyebrow from "@/components/ui/SectionEyebrow";
import SubscribeForm from "@/components/layer3/SubscribeForm";
import { ONLINE_PAYMENTS, NO_CARD_TRIAL, PRICING } from "@/content/canonical-facts";
import { isTenantType } from "@/lib/tenantTypes";
import SignupPaused from "@/components/ui/SignupPaused";

export const metadata: Metadata = {
  title: "Start your 14-day free trial — Tachimao",
  description: "Register your company, choose your workspace address and start 14 days free — nothing is charged today.",
  alternates: { canonical: "/subscribe" },
  robots: { index: false, follow: true },
  openGraph: {
    title: "Start your 14-day free trial — Tachimao",
    description: "Register your company, choose your workspace address and start 14 days free — nothing is charged today.",
    url: "/subscribe",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Start your subscription — Tachimao",
    description: "Register your company and choose your workspace address.",
  },
};

const CYCLES = new Set(["monthly", "quarterly", "half_yearly", "annual"]);

export default async function SubscribePage({
  searchParams,
}: {
  searchParams: Promise<{ cycle?: string; users?: string; trial?: string; type?: string }>;
}) {
  const params = await searchParams;
  const cycle = CYCLES.has(params.cycle || "") ? (params.cycle as string) : "monthly";
  const users = Math.max(5, Math.min(100, Number.parseInt(params.users || "5", 10) || 5));
  // 2026-10-27 (founder): a brand-new signup must get the 14-day free trial, never a
  // charge on setup. /subscribe therefore defaults to the trial; the pay-upfront Order
  // Form path stays reachable only through an explicit opt-out (?trial=0).
  const optOut = params.trial === "0" || params.trial === "false";
  const trial = !ONLINE_PAYMENTS || !optOut;
  const tenantType = isTenantType(params.type) ? params.type : "";
  const showForm = ONLINE_PAYMENTS || NO_CARD_TRIAL;
  const noCard = NO_CARD_TRIAL && !ONLINE_PAYMENTS;
  return (
    <>
      <Navbar />
      <main id="main" className="relative min-h-screen w-full bg-[var(--sgc-gradient-bg)] pt-28 pb-24 md:pt-36 md:pb-32">
        <div className="relative mx-auto max-w-3xl px-6 md:px-10">
          <div className="glass text-center">
            <SectionEyebrow label={trial ? "FREE TRIAL" : "SUBSCRIBE"} />
            <h1 className="mt-4 font-fraunces text-4xl font-semibold leading-[1.05] text-[var(--text-primary)] md:text-5xl">
              {trial ? (
                <>
                  Start your <span className="text-gold-gradient">14-day free trial</span>
                </>
              ) : (
                <>
                  Register your <span className="text-gold-gradient">company</span>
                </>
              )}
            </h1>
            <p className="mx-auto mt-4 max-w-2xl text-[15px] leading-relaxed text-[var(--text-secondary)]">
              {!ONLINE_PAYMENTS && !NO_CARD_TRIAL
                ? "Your own system, five users included. The first 14 days are free."
                : trial
                ? "No card needed to start. 14 days free, then AED 875/month (5 users included). Your workspace is provisioned as soon as you submit."
                : "These are the details for your Order Form. Regulatory items such as goAML, MLRO or TRN are not needed to start."}
            </p>
          </div>
          <div className="mt-6">
            {showForm ? (
              <SubscribeForm tenantType={tenantType} cycle={cycle} users={users} trial={trial} noCard={noCard} />
            ) : (
              <SignupPaused about="the 14-day free trial" />
            )}
          </div>
          <p className="glass glass-note mt-6 text-center text-[0.82rem] leading-relaxed text-[var(--text-muted)]">
            One-time onboarding fee: {PRICING.onboarding.price}. After the 14-day trial: {PRICING.subscription.price}, five
            users included. All prices exclude 5% VAT.
          </p>
        </div>
      </main>
      <Footer />
    </>
  );
}
