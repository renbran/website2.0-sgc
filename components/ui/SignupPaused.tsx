import Link from "next/link";
import { ORG } from "@/content/canonical-facts";

/** Shown instead of the sign-up forms while ONLINE_PAYMENTS is off. */
export default function SignupPaused({ about }: { about: string }) {
  const wa = `https://wa.me/${ORG.phone.slice(1)}?text=${encodeURIComponent(`Hi Tachimao, I would like to start ${about}.`)}`;
  const cta = "inline-flex w-full items-center justify-center rounded-full px-6 py-3.5 text-[0.9rem] font-bold sm:w-auto";
  return (
    <div className="glass text-center">
      <p className="mx-auto max-w-xl text-[15px] leading-relaxed text-[var(--text-secondary)]">
        No card needed. Tell us your company name and we set it up with you.
      </p>
      <div className="mt-6 flex flex-col items-center justify-center gap-3 sm:flex-row">
        <a href={wa} target="_blank" rel="noopener noreferrer" className={`${cta} bg-gold-gradient text-[var(--bg)]`}>
          Message us on WhatsApp
        </a>
        <Link href="/contact" className={`${cta} border border-[var(--accent-strong)] text-[var(--accent)]`}>
          Send a request
        </Link>
      </div>
    </div>
  );
}
