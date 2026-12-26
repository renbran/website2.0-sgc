"use client";

import { Check } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { DEPARTMENTS } from "@/content/business-map";

// One example deal, one step per floor. The figures add up: 2% of 1,850,000 =
// 37,000; 5% VAT = 1,850; total 38,850; the agent's 50% share is taken before VAT.
const STEPS = [
  {
    title: "A client enquires",
    body: "Saved once, with an agent and a next step.",
    part: "Client",
    rows: [["Client", "Example Trading LLC"], ["Agent", "Assigned"], ["Next step", "Viewing on Tuesday"]],
  },
  {
    title: "The deal is agreed",
    body: "The papers join the same record. Operations starts at once.",
    part: "Deal",
    rows: [["Property price", "AED 1,850,000"], ["Brokerage fee, 2%", "AED 37,000"], ["Documents", "Complete"]],
  },
  {
    title: "The invoice is sent and paid",
    body: "It is made from the deal. Nobody waits for an email.",
    part: "Invoice",
    rows: [["Fee", "AED 37,000"], ["VAT, 5%", "AED 1,850"], ["Received", "AED 38,850"]],
  },
  {
    title: "The tax is already recorded",
    body: "Nobody rebuilds the VAT figure when the return is due.",
    part: "Tax",
    rows: [["VAT to declare", "AED 1,850"], ["Taken from", "This invoice"], ["Typed again", "Nothing"]],
  },
  {
    title: "The agent's commission is ready",
    body: "Your own rules work it out, and the agent can see how.",
    part: "Commission",
    rows: [["Agent's share, 50%", "AED 18,500"], ["Company keeps", "AED 18,500"], ["Status", "Ready to pay"]],
  },
  {
    title: "You see the result",
    body: "AI drafts a summary. You check it, and open any number.",
    part: "Your summary",
    rows: [["Company keeps", "AED 18,500"], ["Still unpaid", "AED 0"], ["Summary", "Ready for your review"]],
  },
] as const;

// Second of the lift film at which each step's department is in view.
const FILM = [0, 2.9, 3.6, 5.6, 6.5, 7.6];

function Rows({ rows }: { rows: (typeof STEPS)[number]["rows"] }) {
  return (
    <dl>
      {rows.map(([k, v]) => (
        <div key={k}>
          <dt>{k}</dt>
          <dd>{v}</dd>
        </div>
      ))}
    </dl>
  );
}

export default function DealStory() {
  const list = useRef<HTMLOListElement>(null);
  const film = useRef<HTMLVideoElement>(null);
  const [active, setActive] = useState(0);

  // Scrolling moves the lift. The film time is written straight to the element, so
  // React only renders when the step changes. On phones the film is hidden and never loads.
  useEffect(() => {
    let raf = 0;
    const update = () => {
      raf = 0;
      const items = list.current?.children;
      const el = film.current;
      if (!items || !el) return;
      const middle = window.innerHeight / 2;
      const centre = (n: number) => {
        const r = items[n].getBoundingClientRect();
        return r.top + r.height / 2;
      };
      const first = centre(0);
      const span = (centre(items.length - 1) - first) / (items.length - 1);
      const at = Math.min(items.length - 1, Math.max(0, (middle - first) / span));
      setActive(Math.round(at));
      const n = Math.floor(at);
      const time = FILM[n] + ((FILM[n + 1] ?? FILM[n]) - FILM[n]) * (at - n);
      if (el.readyState > 0 && !el.seeking && Math.abs(el.currentTime - time) > 0.03) el.currentTime = time;
    };
    const queue = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    const el = film.current;
    const io = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting || !el) return;
        el.preload = "auto";
        el.load();
        io.disconnect();
      },
      { rootMargin: "20% 0px" },
    );
    if (el) io.observe(el);
    el?.addEventListener("seeked", queue);
    el?.addEventListener("loadeddata", queue);
    update();
    window.addEventListener("scroll", queue, { passive: true });
    window.addEventListener("resize", queue);
    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
      el?.removeEventListener("seeked", queue);
      el?.removeEventListener("loadeddata", queue);
      window.removeEventListener("scroll", queue);
      window.removeEventListener("resize", queue);
    };
  }, []);

  return (
    <section className="tm-section tm-paper" aria-labelledby="story-heading" id="how-it-works">
      <div className="tm-wrap">
        <div className="tm-head">
          <h2 id="story-heading">Type it once. It goes all the way up.</h2>
          <p>Follow one deal through six departments.</p>
        </div>
        <div className="tm-story">
          <ol ref={list}>
            {STEPS.map((s, i) => (
              <li key={s.title} data-on={i === active || undefined}>
                <p className="tm-where">{DEPARTMENTS[i].name}</p>
                <h3>{s.title}</h3>
                <p>{s.body}</p>
                <div className="tm-inline-part">
                  <Rows rows={s.rows} />
                </div>
              </li>
            ))}
          </ol>
          <div className="tm-ride" aria-hidden="true">
            <div className="tm-frame">
              <video ref={film} src="/videos/home/lift.mp4" poster="/images/building/lift.webp" width={1280} height={720} muted playsInline preload="none" tabIndex={-1} />
              <div className="tm-record">
                <p className="tm-record-bar">
                  <strong>Deal record</strong>
                  <span>Example figures</span>
                </p>
                <ul>
                  {STEPS.map((s, i) => (
                    <li key={s.part} data-state={i === active ? "now" : i < active ? "done" : undefined}>
                      {i < active ? <Check size={16} /> : null}
                      {s.part}
                    </li>
                  ))}
                </ul>
                <Rows rows={STEPS[active].rows} />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
