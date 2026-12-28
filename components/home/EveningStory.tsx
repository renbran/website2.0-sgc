import PauseMotion from "@/components/ui/PauseMotion";
import EveningEffects from "./EveningEffects";
import LitBuilding from "./LitBuilding";
import Words from "./Words";

// Ground floor first. `at` is where the bubble starts, as a share of the building's width.
const REPLIES = [
  { who: "Sales", says: "About 2 million?", at: 0.34 },
  { who: "Operations", says: "Which project?", at: 0.08 },
  { who: "Finance", says: "1.7. Still checking.", at: 0.42 },
  { who: "Compliance", says: "VAT is in another file.", at: 0.05 },
  { who: "People", says: "Commissions aren't done.", at: 0.33 },
  { who: "Reports", says: "Ready on Sunday.", at: 0.1 },
];

/**
 * The opening of the homepage: one evening, one question, six answers, then one.
 * Scrolling moves between the scenes. All text is in the page source, and with
 * reduced motion or no JavaScript the scenes simply follow each other.
 */
export default function EveningStory() {
  return (
    <section className="ev over-dark" aria-label="One evening in your business">
      <div className="ev-stage">
        <div className="ev-shot" aria-hidden="true">
          <LitBuilding eager sizes="(max-width: 1023px) 160vw, 100vw" />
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
          <h1>
            <span className="kw ev-in">Odoo ERP in Dubai and the UAE</span>
            <Words lines={["Ask once.", "Know at once."]} />
          </h1>
          <p className="ev-in">ERP software that joins your sales, accounting, VAT and staff records in one place. One system. One fixed price.</p>
          <div className="tm-actions ev-in">
            <a className="tm-btn tm-btn-solid" href="/contact">
              Book a discovery call
            </a>
            <a className="tm-btn tm-btn-line" href="/diagnostic">
              Check your business
            </a>
          </div>
          <p className="ev-hint ev-in">Scroll. You may know this evening.</p>
        </div>
        <div className="ev-scene">
          <p className="ev-time ev-in">Thursday, 7:40 pm</p>
          <h2>
            <Words lines={["Dinner is ready.", "The numbers are not."]} />
          </h2>
          <p className="ev-chat ev-in">
            <b>Home</b> Are you close?
          </p>
          <p className="ev-chat ev-you ev-in">
            <b>You, to the team</b> How much do clients owe us?
          </p>
        </div>
        <div className="ev-scene">
          <p className="ev-time ev-in">Thursday, 9:15 pm</p>
          <h2>
            <Words lines={["Everyone replies.", "No one agrees."]} />
          </h2>
          <p className="ev-in">Good people, working late, in files that never meet.</p>
        </div>
        <div className="ev-scene">
          <h2>
            <Words lines={["Floor by floor, the lights come on.", "One by one, the guesswork's gone."]} />
          </h2>
          <p className="ev-in">This is what a good ERP system does. Type it once, and every team sees it.</p>
        </div>
        <div className="ev-scene">
          <p className="ev-time ev-in">Another Thursday, 7:40 pm</p>
          <h2>
            <Words lines={["You ask. You know.", "You go home."]} />
          </h2>
          <div className="ev-answer ev-in">
            <p>Clients owe you</p>
            <strong>
              AED <span className="ev-count">1,842,500</span>
            </strong>
            <p>12 invoices, 4 of them late</p>
            <small>Example figures</small>
          </div>
          <p className="ev-chat ev-you ev-in">
            <b>You, to home</b> On my way.
          </p>
        </div>
        <span className="ev-bar" aria-hidden="true" />
        <PauseMotion />
      </div>
      <EveningEffects />
    </section>
  );
}
