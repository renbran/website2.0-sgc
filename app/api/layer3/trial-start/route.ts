import { NextRequest, NextResponse } from "next/server";
import {
  clientIp,
  Layer3UserError,
  rateLimited,
  startTrialWithoutCard,
  turnstileOk,
} from "@/lib/layer3";

export const runtime = "nodejs";

const REQUEST_ID_RE = /^[A-Za-z0-9_\-:.]{8,128}$/;

export async function POST(req: NextRequest) {
  const ip = clientIp(req.headers);
  if (rateLimited(`trial-start:${ip}`, 8)) {
    return NextResponse.json({ ok: false, error: "Too many attempts. Please try again in a few minutes." }, { status: 429 });
  }
  let body: Record<string, unknown>;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ ok: false, error: "Invalid request." }, { status: 400 });
  }
  const requestId = typeof body.request_id === "string" ? body.request_id.trim() : "";
  if (!REQUEST_ID_RE.test(requestId)) {
    return NextResponse.json({ ok: false, error: "Please check the form and try again." }, { status: 400 });
  }
  try {
    const result = await startTrialWithoutCard(requestId);
    return NextResponse.json(result);
  } catch (err) {
    if (err instanceof Layer3UserError) {
      return NextResponse.json({ ok: false, code: err.code, error: err.message }, { status: 409 });
    }
    console.error("[api/layer3/trial-start]", (err as Error).message);
    return NextResponse.json(
      { ok: false, error: "We could not start your trial just now. Please try again, or email info@tachimao.com." },
      { status: 502 },
    );
  }
}
