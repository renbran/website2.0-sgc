import { NextRequest, NextResponse } from "next/server";
import { clientIp, rateLimited, turnstileOk } from "@/lib/layer3";
import { createLead } from "@/lib/odoo";
import { aed, packageByCode } from "@/content/accounting-packages";

export const runtime = "nodejs";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function text(v: unknown, max: number): string {
  return typeof v === "string" ? v.trim().slice(0, max) : "";
}

function escapeHtml(s: string): string {
  return s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
}

/**
 * Accounting packages are never sold online: this only adds a CRM lead, and the team calls
 * the person first. No order, no payment link and no portal login are created here.
 */
export async function POST(req: NextRequest) {
  const ip = clientIp(req.headers);
  if (rateLimited(`acc-enquiry:${ip}`, 8)) {
    return NextResponse.json({ ok: false, error: "Too many attempts. Please try again in a few minutes." }, { status: 429 });
  }
  let body: Record<string, unknown>;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ ok: false, error: "Invalid request." }, { status: 400 });
  }
  // Honeypot: pretend success so bots learn nothing, but never reach Odoo.
  if (text(body?.website, 200)) return NextResponse.json({ ok: true });
  if (!(await turnstileOk(text(body?.turnstile_token, 4096) || undefined, ip))) {
    return NextResponse.json({ ok: false, error: "Please complete the verification and try again." }, { status: 400 });
  }

  const pkg = packageByCode(text(body?.package, 20));
  const annual = body?.cycle === "annual";
  const company = text(body?.company_name, 120);
  const name = text(body?.contact_name, 80);
  const email = text(body?.email, 254).toLowerCase();
  const phone = text(body?.mobile, 24);
  const message = text(body?.message, 2000);
  if (!pkg || company.length < 2 || name.length < 2 || !EMAIL_RE.test(email) || phone.replace(/\D/g, "").length < 7) {
    return NextResponse.json({ ok: false, error: "Please check the form and try again." }, { status: 400 });
  }

  try {
    await createLead({
      name: `Accounting package ${pkg.name} — ${company}`,
      contactName: name,
      email,
      phone,
      companyName: company,
      marketingConsent: body?.marketing_consent === true,
      description: [
        `<p><strong>Service:</strong> Accounting package ${escapeHtml(pkg.name)}, ${aed(pkg.monthly)}/month, ${
          annual ? "annual prepayment (12 for 11)" : "monthly billing"
        }</p>`,
        `<p><strong>Message:</strong></p><p>${
          message ? escapeHtml(message).replace(/\n/g, "<br/>") : "Please contact me about this package."
        }</p>`,
        "<p>Discuss first. Payment is needed before work starts. Nothing was ordered or paid online.</p>",
        "<p><em>Submitted via tachimao.com contact form.</em></p>",
      ].join("\n"),
    });
    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error("[api/accounting/subscribe]", (err as Error).message);
    return NextResponse.json(
      { ok: false, error: "We could not send your request right now. Please try again, or email info@tachimao.com." },
      { status: 502 },
    );
  }
}
