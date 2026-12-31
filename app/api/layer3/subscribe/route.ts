import { NextRequest, NextResponse } from "next/server";
import {
  clientIp,
  createCheckout,
  Layer3UserError,
  rateLimited,
  turnstileOk,
} from "@/lib/layer3";
import { requestOther } from "@/lib/odoo";
import { isTenantType, MAX_REQUIREMENT, OTHER } from "@/lib/tenantTypes";

import { NO_CARD_TRIAL, ONLINE_PAYMENTS } from "@/content/canonical-facts";

export const runtime = "nodejs";

const REQUEST_ID_RE = /^[A-Za-z0-9_\-:.]{8,128}$/;
const CYCLES = new Set(["monthly", "quarterly", "half_yearly", "annual"]);
const EMIRATES = new Set(["DU", "AZ", "SH", "AJ", "UQ", "RK", "FU"]);

function text(v: unknown, max: number): string {
  return typeof v === "string" ? v.trim().slice(0, max) : "";
}

/**
 * Creates (idempotently, keyed on request_id) the customer and the Order Form quotation in
 * Odoo and returns the hosted Sign & Pay link. No payment or customer data is stored here.
 */
export async function POST(req: NextRequest) {
  const ip = clientIp(req.headers);
  if (rateLimited(`subscribe:${ip}`, 8)) {
    return NextResponse.json({ ok: false, error: "Too many attempts. Please try again in a few minutes." }, { status: 429 });
  }
  let body: Record<string, unknown>;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ ok: false, error: "Invalid request." }, { status: 400 });
  }
  // Honeypot: pretend success so bots learn nothing, but never reach Odoo.
  if (text(body.website, 200)) {
    return NextResponse.json({ ok: true, checkout_url: "/subscribe/done" });
  }
  if (!(await turnstileOk(text(body.turnstile_token, 4096) || undefined, ip))) {
    return NextResponse.json({ ok: false, error: "Please complete the verification and try again." }, { status: 400 });
  }

  const requestId = text(body.request_id, 128);
  const cycle = text(body.cycle, 20);
  const users = Number(body.users);
  const emirate = text(body.emirate, 2).toUpperCase() || "DU";
  const isTrial = body.trial === true;
  const tenantType = text(body.tenant_type, 20);

  if (!REQUEST_ID_RE.test(requestId) || !EMIRATES.has(emirate)) {
    return NextResponse.json({ ok: false, error: "Please check the form and try again." }, { status: 400 });
  }
  if (tenantType === OTHER) {
    const values = {
      company_name: text(body.company_name, 120),
      contact_name: text(body.contact_name, 80),
      email: text(body.email, 254).toLowerCase(),
      mobile: text(body.mobile, 24),
      requirement: text(body.requirement, MAX_REQUIREMENT),
      marketing_consent: body.marketing_consent === true,
    };
    if (!values.company_name || !values.contact_name || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email) || !values.requirement) {
      return NextResponse.json({ ok: false, error: "Please fill in your company, name, email and what you need." }, { status: 400 });
    }
    try {
      return NextResponse.json({ ok: true, reference: await requestOther(values) });
    } catch (err) {
      console.error("[api/layer3/subscribe] other", (err as Error).message);
      return NextResponse.json(
        { ok: false, error: "We could not send your request right now. Please try again, or email support@tachimao.com." },
        { status: 502 },
      );
    }
  }
  // Never guessed: it decides which workspace is set up.
  if (!isTenantType(tenantType)) {
    return NextResponse.json({ ok: false, error: "Please choose your type of business." }, { status: 400 });
  }
  if (!isTrial && (!CYCLES.has(cycle) || !Number.isInteger(users))) {
    return NextResponse.json({ ok: false, error: "Please check the form and try again." }, { status: 400 });
  }
  // While card sign-up is paused (ONLINE_PAYMENTS=false), the only self-service path
  // is the no-card 14-day trial.
  if (!ONLINE_PAYMENTS && !(NO_CARD_TRIAL && isTrial)) {
    return NextResponse.json(
      { ok: false, error: "Online sign-up is paused. Please email info@tachimao.com and we will set you up." },
      { status: 503 },
    );
  }

  // Trial signups don't pick a cycle or user count — they default to monthly / 5 users
  // (the only product is the 5-user, AED-875/month Layer 3 plan).
  const payload: Record<string, unknown> = {
    request_id: requestId,
    slug: text(body.slug, 30).toLowerCase(),
    company_name: text(body.company_name, 120),
    contact_name: text(body.contact_name, 80),
    email: text(body.email, 254).toLowerCase(),
    cycle: isTrial ? "monthly" : cycle,
    users: isTrial ? 5 : users,
    country_code: "AE",
    emirate,
    tenant_type: tenantType,
  };
  if (isTrial) payload.trial = true;
  const mobile = text(body.mobile, 24);
  if (mobile) payload.mobile = mobile;
  const licence = text(body.trade_licence_no, 64);
  if (licence) payload.trade_licence_no = licence;
  if (body.marketing_consent === true) payload.marketing_consent = true;

  try {
    const result = await createCheckout(payload);

    // For trial signups the customer never leaves this site when no card is taken
    // (the form calls /api/layer3/trial-start next); with cards, Odoo's Sign & Pay
    // page collects the card and its subscription machinery handles the rest.
    return NextResponse.json({
      ok: true,
      trial: isTrial,
      checkout_url: result.checkout_url,
      sale_order_name: result.sale_order_name,
      amount_untaxed: result.amount_untaxed,
      amount_tax: result.amount_tax,
      amount_total: result.amount_total,
      currency: result.currency,
    });
  } catch (err) {
    if (err instanceof Layer3UserError) {
      return NextResponse.json({ ok: false, code: err.code, error: err.message }, { status: 409 });
    }
    console.error("[api/layer3/subscribe]", (err as Error).message);
    return NextResponse.json(
      { ok: false, error: "We could not create your order right now. Please try again, or email info@tachimao.com." },
      { status: 502 },
    );
  }
}
