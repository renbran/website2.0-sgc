import { Mail, MessageCircle, Phone } from "lucide-react";
import { JsonLd } from "@/components/JsonLd";
import { FAQS, ORG, PRICING } from "@/content/canonical-facts";

const WHATSAPP = `https://wa.me/${ORG.phone.slice(1)}?text=${encodeURIComponent("Hi Tachimao, I would like to talk about my business systems.")}`;
const PHONE_TEXT = "+971 52 198 5231";

const STEPS = [
  { title: "We look first", body: "We review how your business runs today, whichever system you use.", get: "A list of what is broken and a costed plan" },
  { title: "We fix the price", body: "The scope, price and timeline are agreed before any work starts.", get: "A signed order form" },
  { title: "We build in stages", body: "Your team keeps working while each part goes live and is tested.", get: "A working system, with support after launch" },
  { title: "We look after it", body: "Updates, security and UAE rule changes are covered every year.", get: "A yearly maintenance contract" },
];

export function HowWeWork() {
  return (
    <section className="tm-section tm-paper" aria-labelledby="work-heading" id="approach">
      <div className="tm-wrap">
        <div className="tm-head">
          <h2 id="work-heading">We look first. Then we build.</h2>
          <p>Every Odoo implementation starts with your problem. If the Odoo you already have can be saved, we will tell you.</p>
        </div>
        <ol className="tm-steps">
          {STEPS.map((s) => (
            <li key={s.title}>
              <h3>{s.title}</h3>
              <p>{s.body}</p>
              <p className="tm-get">
                <span>You get</span>
                {s.get}
              </p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

const PRICES = [
  { name: "Odoo implementation", price: PRICING.implementation.tiers[0].price, unit: "from, once", body: `A standard Odoo setup. With changes made to fit your business, it is ${PRICING.implementation.tiers[1].price}.`, href: "/services/odoo-implementation-uae", link: "What Odoo implementation includes" },
  { name: "Yearly care", price: "20%", unit: "of the implementation price, each year", body: "Maintenance, security updates, UAE rule changes and priority support. Required for every implementation.", href: "/services/odoo-implementation-uae", link: "What yearly care covers" },
  { name: "Hosted Odoo", price: "AED 875", unit: "a month, minimum", body: "A ready-made system we host for you, with five users included. The first 14 days are free.", href: "/pricing", link: "See plans" },
];

export function Prices() {
  return (
    <section className="tm-section tm-navy over-dark" aria-labelledby="pricing-heading" id="pricing">
      <div className="tm-wrap">
        <div className="tm-head">
          <h2 id="pricing-heading">No surprise in the price</h2>
          <p>What Odoo ERP costs in the UAE, in dirhams. Prices do not include 5% VAT.</p>
        </div>
        <div className="tm-prices">
          {PRICES.map((x) => (
            <div key={x.name}>
              <h3>{x.name}</h3>
              <p className="tm-price">
                {x.price} <span>{x.unit}</span>
              </p>
              <p>{x.body}</p>
              <a className="tm-link" href={x.href}>
                {x.link}
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: FAQS.map((f) => ({ "@type": "Question", name: f.question, acceptedAnswer: { "@type": "Answer", text: f.answer } })),
};

export function Questions() {
  return (
    <section className="tm-section tm-paper" aria-labelledby="faq-heading" id="faq">
      <JsonLd data={faqSchema} />
      <div className="tm-wrap tm-faq">
        <h2 id="faq-heading">Fair questions. Straight answers.</h2>
        <div>
          {FAQS.map((f) => (
            <details key={f.question}>
              <summary>{f.question}</summary>
              <p>{f.answer}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Talk({
  title = "What would you ask tonight?",
  body = "Send us the question. Our Odoo consultants in Dubai will tell you what stands between you and the answer, within one business day.",
}) {
  return (
    <section className="tm-section tm-tint" aria-labelledby="contact-heading" id="contact">
      <div className="tm-wrap tm-talk">
        <div>
          <h2 id="contact-heading">{title}</h2>
          <p>{body}</p>
          <div className="tm-actions">
            <a className="tm-btn tm-btn-solid" href="/contact">
              Book a discovery call
            </a>
            <a className="tm-btn tm-btn-line" href="/diagnostic">
              Check your business
            </a>
          </div>
        </div>
        <address>
          <a href={`tel:${ORG.phone}`}>
            <span>Phone</span>
            {PHONE_TEXT}
          </a>
          <a href={WHATSAPP} target="_blank" rel="noopener noreferrer">
            <span>WhatsApp, any time</span>
            {PHONE_TEXT}
          </a>
          <a href={`mailto:${ORG.email}`}>
            <span>Email</span>
            {ORG.email}
          </a>
          <p>
            <span>Office</span>
            {ORG.operatingAddress.street}, {ORG.operatingAddress.locality}
          </p>
          <p>
            <span>Hours</span>
            Monday to Saturday, 9:00 to 18:00
          </p>
        </address>
      </div>
    </section>
  );
}

export function ContactRail() {
  return (
    <div className="tm-rail">
      <a href={`tel:${ORG.phone}`} aria-label={`Call ${PHONE_TEXT}`}>
        <Phone size={20} aria-hidden />
      </a>
      <a href={`mailto:${ORG.email}`} aria-label={`Email ${ORG.email}`}>
        <Mail size={20} aria-hidden />
      </a>
      <a href={WHATSAPP} target="_blank" rel="noopener noreferrer" aria-label="Message us on WhatsApp" className="tm-rail-wa">
        <MessageCircle size={20} aria-hidden />
      </a>
    </div>
  );
}
