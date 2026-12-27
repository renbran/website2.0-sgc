import Image from "next/image";
import Words from "@/components/home/Words";

const DAYS = [
  { day: 1, photo: "sales", lines: ["You talk.", "We take notes."], body: "We follow one real deal, from the first call to the final payment, and write down where it slows." },
  { day: 23, photo: "operations", lines: ["We draw it.", "You change it."], body: "You see the plan before anything is built. It is cheap to change a drawing." },
  { day: 46, photo: "people", lines: ["We build it.", "Your team tries it."], body: "One part goes live at a time, so your people keep working and learn as it grows." },
  { day: 90, photo: "ai", lines: ["You run it.", "We stay near it."], body: "Yearly care covers updates, security and changes to UAE rules." },
];

/** A visitor's own first three months, one photo per step. Scenes are played by StoryEffects. */
export default function FirstDays() {
  return (
    <section className="tm-home fd over-dark" aria-labelledby="days-heading">
      <div className="fd-stage">
        <div className="fd-top">
          <h2 id="days-heading">Your first 90 days with us</h2>
          <p>A typical Odoo implementation. Yours is agreed in writing before work starts.</p>
        </div>
        {DAYS.map((d) => (
          <div key={d.day} className="fd-scene">
            <div className="fd-photo">
              <Image src={`/images/building/${d.photo}.webp`} alt="" fill sizes="(max-width: 1023px) 170vw, 100vw" className={`fd-${d.photo}`} />
            </div>
            <div className="fd-text">
              <p className="fd-day">
                Day <span>{d.day}</span>
              </p>
              <h3>
                <Words lines={d.lines} />
              </h3>
              <p className="fd-in">{d.body}</p>
            </div>
          </div>
        ))}
        <div className="fd-bar" aria-hidden="true">
          <span />
        </div>
      </div>
    </section>
  );
}
