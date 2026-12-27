import LitBuilding from "@/components/home/LitBuilding";
import { ORG } from "@/content/canonical-facts";
import { GOAL, PRINCIPLE, storyEvents, VISION } from "@/content/company-story";
import type { ReactNode } from "react";
import StoryEffects from "./StoryEffects";
import "@/styles/home.css";
import "@/styles/evening.css";
import "@/styles/story.css";

const CHECKS = [
  { q: "Are you a licensed company?", a: "Yes. We trade under a Dubai free-zone licence that is valid until 6 May 2027. We will send you a copy if you ask." },
  { q: "Where can I meet you?", a: `${ORG.operatingAddress.street}, ${ORG.operatingAddress.locality}. We are open Monday to Saturday, 9:00 to 18:00.` },
  { q: "Can I speak to a client?", a: "Yes. We keep client names private on this site, and arrange reference calls under NDA." },
  { q: "How do I know the price will not grow?", a: "The scope, price and timeline are written down and signed before work starts. Our prices are on this site.", href: "/pricing", link: "See prices" },
  { q: "Do you send my e-invoices to the tax authority?", a: "No. We set up and customise the Odoo e-invoicing module, then connect it to the Accredited Service Provider you choose.", href: "/services/uae-e-invoicing-odoo", link: "How e-invoicing works" },
  { q: "Who looks after the system later?", a: "We do. Yearly care covers maintenance, security updates, UAE rule changes and priority support.", href: "/services/odoo-implementation-uae", link: "What yearly care covers" },
];

// Each word is its own element so that the sentence can light up as it is read.
const Lit = ({ text }: { text: string }) => text.split(" ").map((w, i) => <span key={i}>{w} </span>);

/** Goal and vision, then `between`, the timeline, and the checks people make before they call. */
export default function CompanyStory({ between }: { between?: ReactNode }) {
  const events = storyEvents();
  return (
    <div className="tm-home">
      <section className="tm-section tm-paper" aria-labelledby="goal-heading">
        <div className="tm-wrap st-goal">
          <div>
            <h2 id="goal-heading">Our goal</h2>
            <p className="st-lit">
              <Lit text={GOAL} />
            </p>
          </div>
          <div>
            <h2>Our vision</h2>
            <p className="st-lit">
              <Lit text={VISION} />
            </p>
          </div>
          <p className="st-principle">{PRINCIPLE}</p>
        </div>
      </section>

      {between}

      <section className="tm-section st-story over-dark" aria-labelledby="timeline-heading" id="our-story">
        <div className="tm-wrap">
          <div className="tm-head">
            <h2 id="timeline-heading">How we were built</h2>
            <p>Each step lit another floor. Scroll to see what happened, and why.</p>
          </div>
          <div className="st-grid">
            <div className="st-side" aria-hidden="true">
              <div className="st-building">
                <div>
                  <LitBuilding sizes="75vw" />
                </div>
              </div>
            </div>
            <ol className="st-events">
              {events.map((e) => (
                <li key={e.title}>
                  <p className="st-when">
                    {e.when}
                    {e.draft ? <span>Draft: {e.draft.toLowerCase()}</span> : null}
                  </p>
                  <h3>{e.title}</h3>
                  <p>{e.body}</p>
                  {e.client ? (
                    <div className="st-client">
                      <p>{e.client.who}</p>
                      <dl>
                        <dt>Problem</dt>
                        <dd>{e.client.problem}</dd>
                        <dt>What we built</dt>
                        <dd>{e.client.built}</dd>
                        <dt>Result</dt>
                        <dd>{e.client.result}</dd>
                        <dt>In our care</dt>
                        <dd>{e.client.care}</dd>
                      </dl>
                      <a className="tm-link" href={e.client.href}>
                        Read the full story
                      </a>
                    </div>
                  ) : null}
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      <section className="tm-section tm-tint" aria-labelledby="checks-heading" id="check-us">
        <div className="tm-wrap">
          <div className="tm-head">
            <h2 id="checks-heading">Check us before you call</h2>
            <p>Six things people ask before they trust a new company with their books.</p>
          </div>
          <div className="st-checks">
            {CHECKS.map((c) => (
              <div key={c.q}>
                <h3>{c.q}</h3>
                <p>{c.a}</p>
                {c.href ? (
                  <a className="tm-link" href={c.href}>
                    {c.link}
                  </a>
                ) : null}
              </div>
            ))}
          </div>
        </div>
      </section>
      <StoryEffects />
    </div>
  );
}
