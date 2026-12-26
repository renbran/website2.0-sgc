"use client";

import { ArrowLeft, ArrowRight, ZoomIn } from "lucide-react";
import { memo, useEffect, useLayoutEffect, useMemo, useRef, useState } from "react";
import { DEPARTMENTS, type Department } from "@/content/business-map";
import { getLenis } from "@/lib/lenis";
import { blockAnchor, Building, buildingAnchor, Core, coreLabel, Garden, Plate, type Pt, routePath } from "./iso";

type View = { dept: number | null; item: number | null };
type Camera = { x: number; y: number; s: number };

// Painter's order: blocks further back are drawn first.
const DRAW_ORDER = DEPARTMENTS.map((d, i) => ({ d, i })).sort((a, b) => a.d.at[0] + a.d.at[1] - b.d.at[0] - b.d.at[1]);

/** Where the camera looks, and how much of the plan (in drawing units) must fit. */
function target(view: View): { at: Pt; w: number; h: number } {
  if (view.dept === null) return { at: { x: 0, y: 330 }, w: 1250, h: 830 };
  const d = DEPARTMENTS[view.dept];
  if (view.item === null) {
    const { middle } = blockAnchor(d.at);
    return { at: { x: middle.x, y: middle.y - 20 }, w: 470, h: 420 };
  }
  return { at: buildingAnchor(d.at, view.item, d.items[view.item].id).middle, w: 250, h: 280 };
}

function cameraFor(view: View, w: number, h: number): Camera {
  const t = target(view);
  const desktop = w >= 1024;
  // On desktop the map is framed to the right of the text column (same sums as .tm-intro in home.css).
  const left = desktop ? Math.max(72, (w - 1440) / 2 + 72) + Math.min(w * 0.33, 480) + 16 : 0;
  const top = desktop ? 150 : 24;
  const areaW = w - left - (desktop ? 40 : 0);
  const areaH = h - top - 24;
  const s = Math.min(areaW / t.w, areaH / t.h);
  return { x: left + areaW / 2 - t.at.x * s, y: top + areaH / 2 - t.at.y * s, s };
}

const City = memo(function City({ view, onPick }: { view: View; onPick: (dept: number, item: number | null) => void }) {
  const away = view.dept === null ? "" : "tm-dim";
  return (
    <>
      <g className={away}>
        <Garden at={[0, 0]} />
        {DEPARTMENTS.map((d) => (
          <path key={d.id} className="tm-route" d={routePath(d.at)} />
        ))}
      </g>
      {DRAW_ORDER.filter(({ d }) => d.at[0] + d.at[1] < 2).map(({ d, i }) => (
        <Block key={d.id} d={d} index={i} view={view} onPick={onPick} />
      ))}
      <g className={away}>
        <Core />
      </g>
      {DRAW_ORDER.filter(({ d }) => d.at[0] + d.at[1] >= 2).map(({ d, i }) => (
        <Block key={d.id} d={d} index={i} view={view} onPick={onPick} />
      ))}
      <g className={away}>
        <Garden at={[2, 2]} />
      </g>
    </>
  );
});

function Block({ d, index, view, onPick }: { d: Department; index: number; view: View; onPick: (dept: number, item: number | null) => void }) {
  const open = view.dept === index;
  return (
    <g className={view.dept !== null && !open ? "tm-block tm-dim" : "tm-block"} onClick={() => !open && onPick(index, null)}>
      <Plate at={d.at} tone="deep" />
      {d.items.map((item, slot) => (
        <g
          key={item.id}
          className={`tm-building ${open && view.item !== null && view.item !== slot ? "tm-dim" : ""}`}
          onClick={open ? () => onPick(index, slot) : undefined}
        >
          <Building at={d.at} slot={slot} id={item.id} />
        </g>
      ))}
    </g>
  );
}

export default function BusinessMap() {
  const stage = useRef<HTMLDivElement>(null);
  const tabs = useRef<HTMLDivElement>(null);
  const panel = useRef<HTMLDivElement>(null);
  const [size, setSize] = useState<{ w: number; h: number } | null>(null);
  const [view, setView] = useState<View>({ dept: null, item: null });
  const [moved, setMoved] = useState(false);

  useLayoutEffect(() => {
    const el = stage.current;
    if (!el) return;
    const ro = new ResizeObserver(([entry]) => {
      setMoved(false);
      setSize({ w: entry.contentRect.width, h: entry.contentRect.height });
    });
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  const go = useMemo(
    () => (dept: number | null, item: number | null) => {
      setMoved(true);
      setView({ dept, item });
      // On a phone the text sits under the map: bring tabs, map and text into one view.
      const el = tabs.current;
      if (dept !== null && el && window.innerWidth < 1024) {
        const top = el.getBoundingClientRect().top + window.scrollY - 84;
        const lenis = getLenis();
        if (lenis) lenis.scrollTo(top, { duration: 0.8 });
        else window.scrollTo({ top });
        const tab = el.children[dept + 1] as HTMLElement | undefined;
        if (tab) el.scrollTo({ left: tab.offsetLeft - 20, behavior: "smooth" });
      }
    },
    [],
  );

  // The label that was clicked disappears, so keep keyboard focus with the new text.
  useEffect(() => {
    if (moved) panel.current?.querySelector<HTMLElement>("[data-current]")?.focus({ preventScroll: true });
  }, [view, moved]);

  useEffect(() => {
    if (view.dept === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") go(view.item === null ? null : view.dept, null);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [view, go]);

  const cam = size ? cameraFor(view, size.w, size.h) : { x: 0, y: 0, s: 1 };
  const dept = view.dept === null ? null : DEPARTMENTS[view.dept];
  const place = (pt: Pt) => ({ transform: `translate(${pt.x * cam.s + cam.x}px, ${pt.y * cam.s + cam.y}px)` });

  return (
    <section className="tm-map over-dark" data-level={view.item !== null ? 2 : view.dept !== null ? 1 : 0} data-moving={moved || undefined} aria-label="Map of a business">
      <div className="tm-intro">
        <h1>Run your whole business on one Odoo system</h1>
        <p>
          We set up Odoo, accounting and AI for companies in the UAE, at a fixed price. Choose a department to see what
          usually goes wrong there and what we build to fix it.
        </p>
        <div className="tm-actions">
          <a className="tm-btn tm-btn-solid" href="/contact">
            Book a discovery call
          </a>
          <a className="tm-btn tm-btn-line" href="/diagnostic">
            Check your business
          </a>
        </div>
      </div>

      <div ref={tabs} className="tm-tabs" role="group" aria-label="Choose a department">
        <button type="button" aria-pressed={dept === null} onClick={() => go(null, null)}>
          Whole business
        </button>
        {DEPARTMENTS.map((d, i) => (
          <button key={d.id} type="button" aria-pressed={view.dept === i} onClick={() => go(i, null)}>
            {d.name}
          </button>
        ))}
      </div>

      <div ref={stage} className="tm-stage" data-ready={size ? "" : undefined}>
        <svg className="tm-svg" aria-hidden="true">
          <g className="tm-cam" style={{ transform: `translate(${cam.x}px, ${cam.y}px) scale(${cam.s})` }}>
            <City view={view} onPick={go} />
          </g>
        </svg>

        <div className="tm-label tm-label-core" data-show={dept === null || undefined} style={place(coreLabel)}>
          <span>One shared database</span>
        </div>

        {DEPARTMENTS.map((d, i) => (
          <div key={d.id}>
            <div className="tm-label tm-label-dept" data-show={dept === null || undefined} style={place(blockAnchor(d.at).label)}>
              <button type="button" tabIndex={dept === null ? 0 : -1} onClick={() => go(i, null)}>
                {d.name}
                <ArrowRight size={14} aria-hidden />
              </button>
            </div>
            {d.items.map((item, slot) => {
              const show = view.dept === i && view.item === null;
              return (
                <div key={item.id} className={`tm-label tm-label-item ${slot === 2 ? "tm-label-front" : ""}`} data-show={show || undefined} style={place(buildingAnchor(d.at, slot, item.id).label)}>
                  <button type="button" tabIndex={show ? 0 : -1} onClick={() => go(i, slot)}>
                    <ZoomIn size={14} aria-hidden />
                    {item.name}
                  </button>
                </div>
              );
            })}
          </div>
        ))}
      </div>

      {/* Every department and problem is in the page source, so search engines and
          AI assistants can read it without clicking the map. */}
      <div ref={panel} className="tm-panel" aria-live="polite">
        {DEPARTMENTS.map((d, i) => (
          <div key={d.id} hidden={view.dept !== i}>
            <button type="button" className="tm-back" onClick={() => go(view.item === null ? null : i, null)}>
              <ArrowLeft size={16} aria-hidden />
              {view.item === null ? "Whole business" : d.name}
            </button>

            <div hidden={view.item !== null}>
              <h2 tabIndex={-1} data-current={view.dept === i && view.item === null ? "" : undefined}>
                {d.name}
              </h2>
              <p className="tm-lead">{d.line}</p>
              <ul className="tm-list">
                {d.items.map((item, slot) => (
                  <li key={item.id}>
                    <button type="button" onClick={() => go(i, slot)}>
                      <span>{item.name}</span>
                      <ArrowRight size={16} aria-hidden />
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            {d.items.map((item, slot) => (
              <div key={item.id} hidden={view.item !== slot}>
                <h3 tabIndex={-1} data-current={view.dept === i && view.item === slot ? "" : undefined}>
                  {item.name}
                </h3>
                <dl>
                  <dt>What usually happens</dt>
                  <dd>{item.today}</dd>
                  <dt>What we build</dt>
                  <dd className="tm-strong">{item.build}</dd>
                </dl>
                {item.proof ? <p className="tm-proof">{item.proof}</p> : null}
                <div className="tm-actions">
                  <a className="tm-btn tm-btn-solid" href={item.href}>
                    {item.linkLabel}
                  </a>
                  <button type="button" className="tm-btn tm-btn-line" onClick={() => go(i, (slot + 1) % 3)}>
                    Next: {d.items[(slot + 1) % 3].name}
                  </button>
                </div>
              </div>
            ))}
          </div>
        ))}
      </div>
    </section>
  );
}
