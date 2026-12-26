import Image from "next/image";
import EveningEffects from "./EveningEffects";

// Ground floor first. `at` is where the bubble starts, as a share of the building's width.
const REPLIES = [
  { who: "Sales", says: "About 2 million?", at: 0.34 },
  { who: "Operations", says: "Which project?", at: 0.08 },
  { who: "Finance", says: "1.7. Still checking.", at: 0.46 },
  { who: "Compliance", says: "VAT is in another file.", at: 0.05 },
  { who: "People", says: "Commissions aren't done.", at: 0.33 },
  { who: "Reports", says: "Ready on Sunday.", at: 0.1 },
];

/**
 * The opening of the homepage: one evening, one question, six answers, then one.
 * Scrolling plays it; nothing needs a click. All text is in the page source, and
 * with reduced motion or no JavaScript the scenes simply follow each other.
 */
export default function EveningStory() {
  return (
    <section className="ev over-dark" aria-label="One evening in your business">
      <div className="ev-stage">
        <div className="ev-shot" aria-hidden="true">
          <Image src="/images/building/building.webp" alt="" fill preload sizes="(max-width: 1023px) 160vw, 100vw" />
          <video src="/videos/home/building.mp4" muted loop playsInline preload="none" tabIndex={-1} />
          <div className="ev-dark" />
          <div className="ev-lift" />
          {REPLIES.map((r, i) => (
            <div key={r.who} className="ev-floor" style={{ "--n": i } as React.CSSProperties}>
              <span className="ev-line" />
              <p className="ev-reply" style={{ left: `${r.at * 100}%` }}>
                <b>{r.who}</b> {r.says}
              </p>
            </div>
          ))}
        </div>

        <div className="ev-scene ev-hero">
          <h1>Ask your business one question. Get one answer.</h1>
          <p>We join your sales, finance, tax and staff records in one Odoo system, at a fixed price. For companies in the UAE.</p>
          <div className="tm-actions">
            <a className="tm-btn tm-btn-solid" href="/contact">
              Book a discovery call
            </a>
            <a className="tm-btn tm-btn-line" href="/diagnostic">
              Check your business
            </a>
          </div>
          <p className="ev-hint">Scroll to see an evening you may know</p>
        </div>
        <div className="ev-scene">
          <p className="ev-time">Thursday, 7:40 pm</p>
          <h2>You ask your team one simple question.</h2>
          <p className="ev-ask">How much do clients owe us?</p>
        </div>
        <div className="ev-scene">
          <p className="ev-time">Thursday, 9:15 pm</p>
          <h2>Six floors. Six different answers.</h2>
          <p>Everyone is working hard. They are working from separate files.</p>
        </div>
        <div className="ev-scene">
          <h2>So we join every floor to one system.</h2>
          <p>Each detail is typed once. Everyone sees the same record.</p>
        </div>
        <div className="ev-scene">
          <p className="ev-time">Another Thursday, 7:40 pm</p>
          <h2>Same question. One answer.</h2>
          <div className="ev-answer">
            <p>Clients owe you</p>
            <strong>AED 1,842,500</strong>
            <p>12 invoices, 4 of them late</p>
            <small>Example figures</small>
          </div>
        </div>
      </div>
      <EveningEffects />
    </section>
  );
}
