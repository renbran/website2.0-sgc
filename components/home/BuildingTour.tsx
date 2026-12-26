"use client";

import { ArrowLeft, ArrowRight, ZoomIn } from "lucide-react";
import Image from "next/image";
import { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";
import { DEPARTMENTS } from "@/content/business-map";
import { getLenis } from "@/lib/lenis";

type View = { dept: number | null; item: number | null };
type Camera = { x: number; y: number; s: number };
type Size = { w: number; h: number };

// Every picture is 16:9 and is measured on a 1920 x 1080 grid.
const W = 1920;
const H = 1080;
const FACADE = { left: 558, right: 1816, top: 48, bottom: 1044 };
const SHAFT = 953;
/** Top edge of each floor in building.webp, ground floor first, and the storey height. */
const FLOOR_TOP = [902, 757, 612, 471, 326, 180];
const STOREY = 145;

const css = (c: Camera) => ({ transform: `translate(${c.x}px, ${c.y}px) scale(${c.s})` });

/** Pixels taken by the text column. Same sums as .tm-intro in home.css. */
const textColumn = (w: number) => (w >= 1024 ? Math.max(72, (w - 1440) / 2 + 72) + Math.min(w * 0.33, 480) + 24 : 0);

/** The whole building, standing on the bottom edge beside the text. */
function outside({ w, h }: Size): Camera {
  const left = textColumn(w);
  const top = left ? 156 : 8;
  const free = w - left - (left ? 84 : 0); // the contact buttons sit on the right
  const s = Math.min(free / (FACADE.right - FACADE.left), (h - top) / (FACADE.bottom + 24 - FACADE.top));
  return { s, x: left + free / 2 - ((FACADE.left + FACADE.right) / 2) * s, y: h - H * s };
}

function atFloor(size: Size, dept: number): Camera {
  const left = textColumn(size.w);
  const s = outside(size).s * 2.6;
  return { s, x: left + (size.w - left) / 2 - ((FACADE.left + FACADE.right) / 2) * s, y: size.h / 2 - (FLOOR_TOP[dept] + STOREY / 2) * s };
}

/** Inside a room: the right 72% of the picture, where the three spots are, fills the free area. */
function room({ w, h }: Size): Camera {
  const left = textColumn(w);
  const s = Math.max((w - left) / (0.72 * W), (h - (left ? 96 : 0)) / H);
  return { s, x: w - W * s, y: h - H * s };
}

function atSpot(size: Size, dept: number, item: number): Camera {
  const { spot } = DEPARTMENTS[dept].items[item];
  const left = textColumn(size.w);
  const s = Math.max(room(size).s * 1.5, (size.w - left) / 700);
  const x = left + (size.w - left) / 2 - spot.x * W * s;
  const y = size.h * 0.54 - spot.y * H * s;
  // Never show past the right, top or bottom edge of the picture.
  return { s, x: Math.max(x, size.w - W * s), y: Math.min(0, Math.max(y, size.h - H * s)) };
}

/** Keeps a whole label inside the picture and clear of the text column. */
function labelX(w: number, name: string, x: number) {
  const left = textColumn(w);
  const half = name.length * (left ? 4.1 : 3.6) + (left ? 30 : 16);
  return Math.min(w - half, Math.max(left + half, x));
}

export default function BuildingTour() {
  const stage = useRef<HTMLDivElement>(null);
  const tabs = useRef<HTMLDivElement>(null);
  const panel = useRef<HTMLDivElement>(null);
  const [size, setSize] = useState<Size | null>(null);
  const [view, setView] = useState<View>({ dept: null, item: null });
  const [moved, setMoved] = useState(false);
  const [rooms, setRooms] = useState(false);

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

  // The six room pictures wait until the first view has settled.
  useEffect(() => {
    const t = setTimeout(() => setRooms(true), 2500);
    return () => clearTimeout(t);
  }, []);

  // The moving version of the same picture: large screens only, after the page has loaded.
  const film = useRef<HTMLVideoElement>(null);
  const outsideNow = view.dept === null;
  useEffect(() => {
    const el = film.current;
    if (!el || !matchMedia("(min-width: 1024px) and (prefers-reduced-motion: no-preference)").matches) return;
    if (!outsideNow) return el.pause();
    const io = new IntersectionObserver(([e]) => (e.isIntersecting ? void el.play().catch(() => {}) : el.pause()));
    const start = () => io.observe(el);
    if (document.readyState === "complete") start();
    else window.addEventListener("load", start, { once: true });
    return () => {
      io.disconnect();
      window.removeEventListener("load", start);
    };
  }, [outsideNow]);

  const go = useCallback((dept: number | null, item: number | null) => {
    setRooms(true);
    setMoved(true);
    setView({ dept, item });
    // On a phone the text sits under the picture: bring tabs, picture and text into one view.
    const el = tabs.current;
    if (dept !== null && el && window.innerWidth < 1024) {
      const top = el.getBoundingClientRect().top + window.scrollY - 84;
      const lenis = getLenis();
      if (lenis) lenis.scrollTo(top, { duration: 0.8 });
      else window.scrollTo({ top });
      const tab = el.children[dept + 1] as HTMLElement | undefined;
      if (tab) el.scrollTo({ left: tab.offsetLeft - 20, behavior: "smooth" });
    }
  }, []);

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

  const inside = view.dept !== null;
  const facade = size ? (view.dept === null ? outside(size) : atFloor(size, view.dept)) : null;

  return (
    <section
      className="tm-map over-dark"
      data-level={view.item !== null ? 2 : inside ? 1 : 0}
      data-moving={moved || undefined}
      aria-label="Tour of a business, floor by floor"
    >
      <div className="tm-intro">
        <h1>Every floor of your business, on one Odoo system</h1>
        <p>
          We set up Odoo, accounting and AI for companies in the UAE, at a fixed price. Choose a floor to see what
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

      <div ref={tabs} className="tm-tabs" role="group" aria-label="Choose a floor">
        <button type="button" aria-pressed={!inside} onClick={() => go(null, null)}>
          Whole building
        </button>
        {DEPARTMENTS.map((d, i) => (
          <button key={d.id} type="button" aria-pressed={view.dept === i} onClick={() => go(i, null)}>
            {d.name}
          </button>
        ))}
      </div>

      <div ref={stage} className="tm-stage" data-ready={size ? "" : undefined}>
        <div className="tm-shot tm-facade" data-show={!inside || undefined} style={facade ? css(facade) : undefined}>
          <Image src="/images/building/building.webp" alt="A six-storey glass office building in Dubai at dusk, with a different department working on each floor" fill preload sizes="(max-width: 1023px) 200vw, 100vw" />
          <video ref={film} src="/videos/home/building.mp4" muted loop playsInline preload="none" aria-hidden="true" tabIndex={-1} />
        </div>
        {facade
          ? DEPARTMENTS.map((d, i) => (
              <button
                key={d.id}
                type="button"
                className="tm-floor"
                data-show={!inside || undefined}
                tabIndex={inside ? -1 : 0}
                onClick={() => go(i, null)}
                style={{
                  left: FACADE.left * facade.s + facade.x,
                  top: FLOOR_TOP[i] * facade.s + facade.y,
                  width: (FACADE.right - FACADE.left) * facade.s,
                  height: STOREY * facade.s,
                  transition: "none",
                }}
              >
                <span>
                  {d.name}
                  <ArrowRight size={14} aria-hidden />
                </span>
              </button>
            ))
          : null}
        {facade ? (
          <p className="tm-core" data-show={!inside || undefined} style={{ left: (SHAFT + 70) * facade.s + facade.x, top: 118 * facade.s + facade.y }}>
            One shared system joins every floor
          </p>
        ) : null}

        {size && rooms
          ? DEPARTMENTS.map((d, i) => {
              const open = view.dept === i;
              const c = open && view.item !== null ? atSpot(size, i, view.item) : room(size);
              return (
                <div key={d.id}>
                  <div className="tm-shot tm-room" data-show={open || undefined} style={css(c)}>
                    <Image src={`/images/building/${d.id}.webp`} alt="" fill sizes="(max-width: 1023px) 250vw, 130vw" loading="eager" fetchPriority={open ? "high" : "low"} />
                  </div>
                  {d.items.map((item, n) => {
                    const show = open && view.item === null;
                    return (
                      <div key={item.id} className="tm-label" data-show={show || undefined} style={{ transform: `translate(${labelX(size.w, item.name, item.spot.x * W * c.s + c.x)}px, ${item.spot.label * H * c.s + c.y}px)` }}>
                        <button type="button" tabIndex={show ? 0 : -1} onClick={() => go(i, n)}>
                          <ZoomIn size={14} aria-hidden />
                          {item.name}
                        </button>
                      </div>
                    );
                  })}
                </div>
              );
            })
          : null}
      </div>

      {/* Every department and problem is in the page source, so search engines and
          AI assistants can read it without clicking the building. */}
      <div ref={panel} className="tm-panel" aria-live="polite">
        {DEPARTMENTS.map((d, i) => (
          <div key={d.id} hidden={view.dept !== i}>
            <button type="button" className="tm-back" onClick={() => go(view.item === null ? null : i, null)}>
              <ArrowLeft size={16} aria-hidden />
              {view.item === null ? "Whole building" : d.name}
            </button>

            <div hidden={view.item !== null}>
              <h2 tabIndex={-1} data-current={view.dept === i && view.item === null ? "" : undefined}>
                {d.name}
              </h2>
              <p className="tm-lead">{d.line}</p>
              <ul className="tm-list">
                {d.items.map((item, n) => (
                  <li key={item.id}>
                    <button type="button" onClick={() => go(i, n)}>
                      <span>{item.name}</span>
                      <ArrowRight size={16} aria-hidden />
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            {d.items.map((item, n) => (
              <div key={item.id} hidden={view.item !== n}>
                <h3 tabIndex={-1} data-current={view.dept === i && view.item === n ? "" : undefined}>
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
                  <button type="button" className="tm-btn tm-btn-line" onClick={() => go(i, (n + 1) % 3)}>
                    Next: {d.items[(n + 1) % 3].name}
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
