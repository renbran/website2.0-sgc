import { Check } from "lucide-react";
import Image from "next/image";
import Words from "@/components/home/Words";
import PauseMotion from "@/components/ui/PauseMotion";
import AboutHeroEffects from "./AboutHeroEffects";
import "@/styles/home.css";
import "@/styles/evening.css";
import "@/styles/about-hero.css";

// What we ask, what we hear, what we find, and what it becomes. As shares of the photo: where the
// lens looks (x, y) and how high the note sits, clear of the faces.
const FINDS = [
  { ask: "How often do you type this?", reply: "Every single time.", before: "Typed again. And again.", after: "Typed once.", x: 0.44, y: 0.55, note: 0.46 },
  { ask: "Which list do you use?", reply: "Depends who you ask.", before: "Whose list is right?", after: "One list. Everyone's.", x: 0.715, y: 0.58, note: 0.43 },
  { ask: "Are these today's numbers?", reply: "Last month's, sorry.", before: "These are last month's.", after: "These are today's.", x: 0.875, y: 0.45, note: 0.32 },
];

const Room = ({ priority = false }: { priority?: boolean }) => (
  <Image src="/images/building/finance.webp" alt="" width={2688} height={1512} sizes="(max-width: 1023px) 160vw, 90vw" priority={priority} />
);

/**
 * One office at night, in three scenes: we look, we find, we build. A lens shows the
 * room under the visitor's pointer until the lights come on. Without JavaScript, or
 * with reduced motion, the room is lit and the three scenes simply follow each other.
 */
export default function AboutHero() {
  return (
    <section className="tm-home ah over-dark" aria-label="How we work">
      <div className="ah-stage">
        <div className="ah-shot" aria-hidden="true">
          <Room priority />
          <div className="ah-night" />
          <div className="ah-shade" />
          <div className="ah-lens">
            <Room />
          </div>
          {FINDS.map((f) => (
            <div key={f.before} className="ah-find" data-x={f.x} data-y={f.y} style={{ left: `${f.x * 100}%`, top: `${f.note * 100}%` }}>
              <span className="ah-before">{f.before}</span>
              <span className="ah-after">
                <Check size={16} /> {f.after}
              </span>
              <span className="ah-ask">{f.ask}</span>
              <span className="ah-reply">{f.reply}</span>
            </div>
          ))}
        </div>

        <div className="ah-scene">
          <h1>
            <span className="kw ah-in">Odoo ERP consultants in Dubai</span>
            <Words lines={["We look. We learn.", "Then it's our turn."]} />
          </h1>
          <p className="ah-in">We are finance and systems people. We sit with your team first, and find where the time and money go. Only then do we suggest an ERP system.</p>
          <div className="tm-actions ah-in">
            <a className="tm-btn tm-btn-solid" href="#our-story">
              See how we were built
            </a>
            <a className="tm-btn tm-btn-line" href="/contact">
              Talk to us
            </a>
          </div>
          <p className="ah-hint ah-in">Move the light around the room.</p>
        </div>
        <div className="ah-scene">
          <h2>
            <Words lines={["We ask. We listen.", "We find what's missing."]} />
          </h2>
          <p className="ah-in">The number typed again. The list nobody trusts. The report that comes too late. Your team knows where it hurts, so we start with them.</p>
        </div>
        <div className="ah-scene">
          <h2>
            <Words lines={["We build what fits.", "And we stay with it."]} />
          </h2>
          <p className="ah-in">One Odoo system, shaped around how your people really work. Then yearly care, so it stays right.</p>
        </div>
        <PauseMotion />
      </div>
      <AboutHeroEffects />
    </section>
  );
}
