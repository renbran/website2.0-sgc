/* eslint-disable @next/next/no-img-element -- one file shared by eight layers; next/image would fetch it per size */

// Top edge of each floor on the 1080-high picture, ground floor first, then the roof.
const EDGES = [902, 757, 612, 471, 326, 180, 48];
const LEFT = 547;
const WIDTH = 1287;

const files = (name: string) => ({ src: `/images/building/${name}.webp`, srcSet: `/images/building/${name}-s.webp 1280w, /images/building/${name}.webp 2560w` });

/**
 * The building at night with its lights off, and one lit layer per floor on top.
 * Only opacity and position ever change, so the graphics card does all the work.
 */
export default function LitBuilding({ sizes, eager = false }: { sizes: string; eager?: boolean }) {
  const load = eager ? ({ loading: "eager", fetchPriority: "high" } as const) : ({ loading: "lazy" } as const);
  return (
    <>
      <img className="lb-base" {...files("evening-dark")} sizes={sizes} alt="" {...load} />
      {EDGES.map((top, i) => {
        const height = (EDGES[i - 1] ?? 1080) - top;
        return (
          <div key={top} className="lb-floor" style={{ left: `${(LEFT / 1920) * 100}%`, width: `${(WIDTH / 1920) * 100}%`, top: `${(top / 1080) * 100}%`, height: `${(height / 1080) * 100}%` }}>
            <img {...files("evening-lit")} sizes={sizes} alt="" {...load} style={{ width: `${(1920 / WIDTH) * 100}%`, left: `${(-LEFT / WIDTH) * 100}%`, top: `${(-top / height) * 100}%` }} />
          </div>
        );
      })}
      <div className="lb-car" />
    </>
  );
}
