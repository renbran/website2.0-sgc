"use client";

import { useState } from "react";
import { CASE_STUDIES } from "@/content/canonical-facts";
import { Building, buildingAnchor, Plate } from "./iso";

const by = (id: string) => CASE_STUDIES.find((c) => c.id === id)!;

// `left` is what remains out of every 100 after the change, from the same signed
// case-study percentages: −80% leaves 20.
const RESULTS = [
  {
    tab: "Large brokerage",
    who: by("dubai-brokerage-900").publicLabel,
    figure: "AED 72M",
    says: "in unpaid invoices recovered in 7 months",
    text: "Deals from 2020 to 2022 had never been fully collected. Linking the CRM, invoices and commissions showed the finance team exactly what was still owed.",
    bars: [
      { label: "Time spent reconciling accounts", left: 20 },
      { label: "Commission disputes", left: 10 },
    ],
    art: "deals",
    href: "/case-studies/dubai-brokerage-72m-recovered",
  },
  {
    tab: "65-person brokerage",
    who: by("uae-brokerage-65").publicLabel,
    figure: "2.2 months",
    says: "for the system to pay for itself",
    text: "Eleven back-office staff were losing about 248 hours a week to repeated typing. That time went back into sales support and collections.",
    bars: [
      { label: "Manual work", left: 25 },
      { label: "Operating cost", left: 34 },
      { label: "Billing errors", left: 10 },
    ],
    art: "reports",
    href: "/case-studies/uae-brokerage-445-roi",
  },
  {
    tab: "Construction contractor",
    who: by("construction-government").publicLabel,
    figure: "AED 10,000 to 12,000",
    says: "of VAT overpayment avoided on each repeat filing",
    text: "Spreadsheets and Zoho could not give the controls that government projects need. One system now tracks each project from start to finish.",
    bars: [],
    art: "projects",
    href: "/case-studies/construction-erp-vat-readiness",
  },
] as const;

const PIC = buildingAnchor([0, 0], 2, "deals").middle;

export default function ClientResults() {
  const [open, setOpen] = useState(0);
  return (
    <section className="tm-section tm-tint" aria-labelledby="results-heading" id="case-study">
      <div className="tm-wrap">
        <div className="tm-head">
          <h2 id="results-heading">What changed for our clients</h2>
          <p>Results from signed case studies. We keep client names private and arrange reference calls under NDA.</p>
        </div>
        <div className="tm-seg" role="group" aria-label="Choose a client">
          {RESULTS.map((r, i) => (
            <button key={r.tab} type="button" aria-pressed={i === open} onClick={() => setOpen(i)}>
              {r.tab}
            </button>
          ))}
        </div>
        {RESULTS.map((r, i) => (
          <article key={r.tab} className="tm-result" hidden={i !== open}>
            <div className="tm-result-img over-dark" aria-hidden="true">
              <svg viewBox={`${PIC.x - 120} ${PIC.y - 135} 240 250`}>
                <Plate at={[0, 0]} tone="deep" />
                <Building at={[0, 0]} slot={2} id={r.art} />
              </svg>
            </div>
            <div className="tm-result-body">
              <h3>{r.who}</h3>
              <p className="tm-figure">
                <strong>{r.figure}</strong> {r.says}
              </p>
              <p>{r.text}</p>
              {r.bars.length ? (
                <div className="tm-bars">
                  {r.bars.map((b) => (
                    <div key={b.label}>
                      <p>
                        {b.label}
                        <strong>{100 - b.left}% less</strong>
                      </p>
                      <div className="tm-bar">
                        <span style={{ width: `${b.left}%` }} />
                      </div>
                    </div>
                  ))}
                  <small>Full bar: before. Blue: after.</small>
                </div>
              ) : null}
              <a className="tm-link" href={r.href}>
                Read the full story
              </a>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
