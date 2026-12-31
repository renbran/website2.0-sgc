import Link from "next/link";

/**
 * Optional consent for news and offers. Never ticked in advance and never needed to send a form.
 * Odoo stores the same words as proof (sgc_layer3_bridge/models/marketing_consent.py): change both together.
 */
export default function MarketingConsent({
  id,
  checked,
  onChange,
}: {
  id: string;
  checked: boolean;
  onChange: (checked: boolean) => void;
}) {
  return (
    <div className="flex items-start gap-3">
      <input
        id={id}
        type="checkbox"
        checked={checked}
        onChange={(e) => onChange(e.target.checked)}
        className="mt-1 h-4 w-4 shrink-0 accent-[var(--accent)]"
      />
      <p className="text-[0.85rem] leading-relaxed text-[var(--text-secondary)]">
        <label htmlFor={id} className="cursor-pointer">
          Yes, send me Tachimao news and offers by email. I can unsubscribe at any time.
        </label>{" "}
        <Link href="/privacy" target="_blank" className="underline underline-offset-2">
          Privacy policy
        </Link>
      </p>
    </div>
  );
}
