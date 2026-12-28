import { NextRequest, NextResponse } from "next/server";
import { call } from "@/lib/layer3";

export const runtime = "nodejs";
export const maxDuration = 60;

// Same cheap per-IP brake as the contact form; Odoo has its own daily limit behind it.
const WINDOW_MS = 10 * 60 * 1000;
const MAX_PER_WINDOW = 25;
const hits = new Map<string, number[]>();

type Talk = { token?: string; replies?: string[]; busy?: boolean };

const clip = (v: unknown, max: number) => (typeof v === "string" ? v.trim().slice(0, max) : "");

export async function POST(req: NextRequest) {
  if (!["same-origin", null].includes(req.headers.get("sec-fetch-site"))) {
    return NextResponse.json({ ok: false }, { status: 403 });
  }
  const ip = req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "unknown";
  const now = Date.now();
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < WINDOW_MS);
  recent.push(now);
  hits.set(ip, recent);
  if (recent.length > MAX_PER_WINDOW) return NextResponse.json({ ok: false }, { status: 429 });

  const body = await req.json().catch(() => ({}));
  const text = clip(body?.text, 1000);
  if (!text) return NextResponse.json({ ok: false }, { status: 400 });

  try {
    for (let attempt = 0; attempt < 3; attempt++) {
      const talk = await call<Talk>(
        "website_talk",
        { text, token: clip(body.token, 100), opening: clip(body.opening, 300) },
        "tachimao.lead.chat",
        45_000,
      );
      if (!talk.busy) {
        return NextResponse.json({ ok: Boolean(talk.token), token: talk.token, replies: talk.replies ?? [] });
      }
      await new Promise((resolve) => setTimeout(resolve, 2500));
    }
  } catch (err) {
    console.error("[api/chat]", (err as Error).message);
  }
  return NextResponse.json({ ok: false }, { status: 502 });
}
