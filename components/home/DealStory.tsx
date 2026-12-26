"use client";

import { useEffect, useRef, useState } from "react";

// One example deal. The figures add up: 2% of 1,850,000 = 37,000; 5% VAT = 1,850;
// invoice total 38,850; the agent's 50% share is taken before VAT = 18,500.
const STEPS = [
  {
    title: "A client enquires",
    body: "The enquiry is saved once, with an agent and a next step. Nobody types the client's name again after this.",
    part: "Client",
    rows: [["Client", "Example Trading LLC"], ["Agent", "Assigned"], ["Next step", "Viewing on Tuesday"]],
  },
  {
    title: "The deal is agreed",
    body: "The client, property and signed papers join the same record. AI can read the documents and fill in the details, and a person checks them.",
    part: "Deal",
    rows: [["Property price", "AED 1,850,000"], ["Brokerage fee, 2%", "AED 37,000"], ["Documents", "Checked by a person"]],
  },
  {
    title: "The invoice goes out",
    body: "Finance does not wait for an email. The invoice is created from the deal, with the right VAT already on it.",
    part: "Invoice",
    rows: [["Fee", "AED 37,000"], ["VAT, 5%", "AED 1,850"], ["Total to collect", "AED 38,850"]],
  },
  {
    title: "The client pays",
    body: "The payment is matched to the invoice. Only then is the commission worked out, using your own rules, and the agent can see how.",
    part: "Commission",
    rows: [["Received", "AED 38,850"], ["Agent's share, 50%", "AED 18,500"], ["Status", "Ready to pay"]],
  },
  {
    title: "You see the result",
    body: "Your report changes as the work happens. If you question a number, you can open it and see the deal behind it.",
    part: "Your report",
    rows: [["Company keeps", "AED 18,500"], ["VAT to declare", "AED 1,850"], ["Still unpaid", "AED 0"]],
  },
] as const;

function Part({ step, on }: { step: (typeof STEPS)[number]; on: boolean }) {
  return (
    <div className="tm-part" data-on={on || undefined}>
      <p>{step.part}</p>
      <dl>
        {step.rows.map(([k, v]) => (
          <div key={k}>
            <dt>{k}</dt>
            <dd>{v}</dd>
          </div>
        ))}
      </dl>
    </div>
  );
}

export default function DealStory() {
  const list = useRef<HTMLOListElement>(null);
  const [active, setActive] = useState(0);

  useEffect(() => {
    const items = list.current?.children;
    if (!items) return;
    // The step crossing the middle of the screen is the current one.
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) if (e.isIntersecting) setActive(Array.prototype.indexOf.call(items, e.target));
      },
      { rootMargin: "-50% 0px -50% 0px" },
    );
    for (const el of items) io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <section className="tm-section tm-paper" aria-labelledby="story-heading" id="how-it-works">
      <div className="tm-wrap">
        <div className="tm-head">
          <h2 id="story-heading">Follow one deal through the system</h2>
          <p>Five steps, one record. This is what changes when your departments stop keeping separate files.</p>
        </div>
        <div className="tm-story">
          <ol ref={list}>
            {STEPS.map((s, i) => (
              <li key={s.title} data-on={i === active || undefined}>
                <h3>{s.title}</h3>
                <p>{s.body}</p>
                <div className="tm-inline-part">
                  <Part step={s} on />
                </div>
              </li>
            ))}
          </ol>
          <div className="tm-record-col" aria-hidden="true">
            <div className="tm-record">
              <div className="tm-record-bar">
                <strong>Deal record</strong>
                <span>Example figures</span>
              </div>
              {STEPS.map((s, i) => (
                <Part key={s.part} step={s} on={i <= active} />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
