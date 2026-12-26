import { GOAL, storyEvents } from "@/content/company-story";
import "@/styles/home.css";
import "@/styles/story.css";

/** Who we are in one band, for pages where people check the company before they call. */
export default function CompanyStrip() {
  const events = storyEvents().slice(0, -1);
  return (
    <section className="tm-home st-strip" aria-labelledby="strip-heading">
      <div className="tm-wrap">
        <div>
          <h2 id="strip-heading">Who you would be working with</h2>
          <p>Our goal: {GOAL.charAt(0).toLowerCase() + GOAL.slice(1)}</p>
          <a className="tm-link" href="/about#our-story">
            See how we got here
          </a>
        </div>
        <ol>
          {events.slice(-4).map((e) => (
            <li key={e.title}>
              <span>
                {e.when}
                {e.draft ? " (draft)" : ""}
              </span>
              {e.title}
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
