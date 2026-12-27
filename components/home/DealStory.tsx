"use client";

import { Check } from "lucide-react";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { DEPARTMENTS } from "@/content/business-map";
import { loadGsap } from "@/lib/lenis";

// One example deal, one step per floor. The figures add up: 2% of 1,850,000 =
// 37,000; 5% VAT = 1,850; total 38,850; the agent's 50% share is taken before VAT.
const STEPS = [
  {
    title: "A client calls. Nothing falls.",
    body: "Saved once, with an agent and a next step.",
    part: "Client",
    rows: [["Client", "Example Trading LLC"], ["Agent", "Assigned"], ["Next step", "Viewing on Tuesday"]],
  },
  {
    title: "They say yes. No paper chase.",
    body: "The papers join the same record. Operations starts at once.",
    part: "Deal",
    rows: [["Property price", "AED 1,850,000"], ["Brokerage fee, 2%", "AED 37,000"], ["Documents", "Complete"]],
  },
  {
    title: "The bill goes out. The money comes in.",
    body: "It is made from the deal. Nobody waits for an email.",
    part: "Invoice",
    rows: [["Fee", "AED 37,000"], ["VAT, 5%", "AED 1,850"], ["Received", "AED 38,850"]],
  },
  {
    title: "The tax adds itself.",
    body: "Nobody rebuilds the VAT figure when the return is due.",
    part: "Tax",
    rows: [["VAT to declare", "AED 1,850"], ["Taken from", "This invoice"], ["Typed again", "Nothing"]],
  },
  {
    title: "The agent gets paid. No argument made.",
    body: "Your own rules work it out, and the agent can see how.",
    part: "Commission",
    rows: [["Agent's share, 50%", "AED 18,500"], ["Company keeps", "AED 18,500"], ["Status", "Ready to pay"]],
  },
  {
    title: "One look, and you know.",
    body: "AI drafts a summary. You check it, and open any number.",
    part: "Your summary",
    rows: [["Company keeps", "AED 18,500"], ["Still unpaid", "AED 0"], ["Summary", "Ready for your review"]],
  },
] as const;

// Where the camera looks at each step, on the 1280 x 2196 picture of the lift shaft:
// centre x, centre y, zoom, and the lift car's top edge.
const VIEW = [
  [330, 1895, 1.35, 1779],
  [330, 1400, 1.35, 1332],
  [950, 1400, 1.35, 1332],
  [330, 952, 1.35, 830],
  [950, 952, 1.35, 830],
  [950, 510, 1.35, 373],
] as const;
const [PIC_W, PIC_H, CAR_H] = [1280, 2196, 325];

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
  const frame = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);

  // Scrolling chooses the step; the camera then glides there at its own pace.
  useEffect(() => {
    let stop = false;
    let undo = () => {};
    void loadGsap().then(({ gsap, ScrollTrigger }) => {
      const el = frame.current;
      const items = list.current?.children;
      if (stop || !el || !items) return;
      const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
      let step = 0;
      const look = (duration: number) => {
        const [cx, cy, zoom, car] = VIEW[step];
        const s = (el.clientWidth / PIC_W) * zoom;
        const keep = (v: number, view: number, all: number) => Math.min(0, Math.max(view - all, v));
        gsap.to(el.querySelector(".tm-shaft"), {
          x: keep(el.clientWidth / 2 - cx * s, el.clientWidth, PIC_W * s),
          y: keep(el.clientHeight / 2 - cy * s, el.clientHeight, PIC_H * s),
          scale: zoom,
          duration,
          ease: "power3.inOut",
          overwrite: true,
        });
        gsap.to(el.querySelector(".tm-car"), { yPercent: (car / CAR_H) * 100, duration: duration * 0.9, ease: "power2.inOut", overwrite: true });
      };
      const ctx = gsap.context(() => {
        look(0);
        [...items].forEach((li, i) =>
          ScrollTrigger.create({
            trigger: li,
            start: "top 62%",
            end: "bottom 62%",
            onToggle: (st) => {
              if (!st.isActive) return;
              step = i;
              setActive(i);
              look(calm ? 0 : 1.25);
            },
          }),
        );
      });
      const ro = new ResizeObserver(() => look(0));
      ro.observe(el);
      undo = () => {
        ro.disconnect();
        ctx.revert();
      };
    });
    return () => {
      stop = true;
      undo();
    };
  }, []);

  return (
    <section className="tm-section tm-paper" aria-labelledby="story-heading" id="how-it-works">
      <div className="tm-wrap">
        <div className="tm-head">
          <h2 id="story-heading">Type it once. It goes all the way up.</h2>
          <p>Follow one property deal through real estate ERP software, from the first call to the last dirham.</p>
        </div>
        <div className="tm-story">
          <div className="tm-ride" aria-hidden="true">
            <div className="tm-frame">
              <div ref={frame} className="tm-window">
                <div className="tm-shaft">
                  <Image src="/images/building/lift-tower.webp" alt="" width={PIC_W} height={PIC_H} sizes="(max-width: 1023px) 135vw, 1000px" />
                  <Image className="tm-car" src="/images/building/lift-car.webp" alt="" width={173} height={CAR_H} />
                </div>
              </div>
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
                <div key={active} className="tm-swap">
                  <Rows rows={STEPS[active].rows} />
                </div>
              </div>
            </div>
          </div>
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
        </div>
      </div>
    </section>
  );
}
