import Image from "next/image";
import GoldDrawIn from "@/components/ui/GoldDrawIn";
import CtaButton from "@/components/ui/CtaButton";
import RevealOnScroll from "@/components/ui/RevealOnScroll";

/** Files live in public/images/services, 16:9. */
export interface ServicePhoto {
  name: string;
  alt: string;
}

export interface ServiceSection {
  question: string;
  answer: string;
  detail?: string;
  table?: ComparisonTable;
  photo?: ServicePhoto;
}

export interface ServiceFaq {
  q: string;
  a: string;
}

export interface ComparisonTable {
  headers: string[];
  rows: string[][];
}

export interface ServiceArticleProps {
  eyebrow: string;
  h1: string;
  answerBlock: string;
  photo: ServicePhoto;
  shortAnswer: string[];
  sections: ServiceSection[];
  comparisonTable?: ComparisonTable;
  faqs: ServiceFaq[];
  authorName: string;
  authorHref: string;
  authorCredentials: string;
  publishedDate: string;
  updatedDate: string;
  internalLinks: { label: string; href: string }[];
  /** Primary sources, shown as visible outbound citations. */
  sources?: { label: string; href: string }[];
}

function formatDate(iso: string) {
  return new Date(iso).toLocaleDateString("en-AE", {
    year: "numeric",
    month: "long",
    day: "numeric",
    timeZone: "UTC",
  });
}

function Photo({ photo, eager = false }: { photo: ServicePhoto; eager?: boolean }) {
  return (
    <Image
      src={`/images/services/${photo.name}.webp`}
      alt={photo.alt}
      width={1600}
      height={900}
      loading={eager ? "eager" : "lazy"}
      sizes="(max-width: 767px) 100vw, 720px"
      className="aspect-video w-full rounded-2xl object-cover"
    />
  );
}

/** Official Odoo logo, unaltered. Never use the "Odoo Partner" badges: partners only. */
function OdooLogo({ height }: { height: number }) {
  // eslint-disable-next-line @next/next/no-img-element
  return <img src="/images/odoo-logo.svg" alt="Odoo" height={height} width={Math.round((height * 919) / 495)} loading="lazy" className="shrink-0" />;
}

function DataTable({ table }: { table: ComparisonTable }) {
  return (
    <div tabIndex={0} role="region" aria-label={`Table: ${table.headers.join(", ")}`} className="overflow-x-auto rounded-2xl border border-[var(--border)] bg-[var(--surface)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]">
      <table className="w-full border-collapse text-left">
        <thead>
          <tr className="border-b border-[var(--border)]">
            {table.headers.map((h) => (
              <th
                key={h}
                style={{ fontFamily: "var(--font-inter)" }}
                className="px-2.5 py-3 align-top text-[0.7rem] font-semibold uppercase tracking-[0.06em] sm:px-5 sm:py-4 sm:text-[0.8rem] sm:tracking-[0.14em] text-[var(--text-secondary)]"
              >
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {table.rows.map((row, i) => (
            <tr key={i} className="border-b border-[var(--hairline-faint)] last:border-none">
              {row.map((cell, j) => (
                <td
                  key={j}
                  className={`px-2.5 py-3 align-top text-[0.85rem] sm:px-5 sm:py-4 sm:text-[0.9rem] ${j === 0 ? "text-[var(--sgc-text-primary)]" : "text-[var(--sgc-text-muted)]"}`}
                >
                  {cell}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default function ServiceArticle({
  eyebrow,
  h1,
  answerBlock,
  photo,
  shortAnswer,
  sections,
  comparisonTable,
  faqs,
  authorName,
  authorHref,
  authorCredentials,
  publishedDate,
  updatedDate,
  internalLinks,
  sources,
}: ServiceArticleProps) {
  return (
    <main id="main" className="relative min-h-screen w-full bg-[var(--sgc-gradient-bg)] pt-28 pb-24 md:pt-36 md:pb-32">
      <GoldDrawIn />
      <article className="mx-auto max-w-4xl px-4 md:px-10">
        <div className="glass">
        <p
          style={{ fontFamily: "var(--font-mono)" }}
          className="text-[0.72rem] font-semibold uppercase tracking-[0.22em] text-[var(--accent-copper)]"
        >
          {eyebrow}
        </p>

        <h1
          style={{ fontFamily: "var(--font-fraunces)" }}
          className="mt-3 text-[clamp(2rem,4.5vw,3.25rem)] font-bold leading-[1.1] text-[var(--sgc-text-primary)]"
        >
          {h1}
        </h1>

        {/* Answer block — first 40-60 words, above the fold, no preamble. This
            is the block AI answer engines quote. */}
        <p className="mt-6 text-[1.15rem] font-medium leading-[1.65] text-[var(--sgc-text-primary)]">
          {answerBlock}
        </p>

        <div className="mt-8">
          <Photo photo={photo} eager />
        </div>

        {/* Short-answer summary box */}
        <div className="mt-6 rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-6">
          <p
            style={{ fontFamily: "var(--font-mono)" }}
            className="text-[0.7rem] font-bold uppercase tracking-[0.2em] text-[var(--accent)]"
          >
            Short answer
          </p>
          <ul className="mt-3 space-y-2">
            {shortAnswer.map((line) => (
              <li key={line} className="flex gap-2.5 text-[0.95rem] leading-[1.6] text-[var(--sgc-text-primary)]">
                <span className="shrink-0 text-[var(--accent)]">✓</span>
                <span>{line}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="mt-4 flex flex-wrap items-center gap-x-3 gap-y-1 text-[0.78rem] text-[var(--sgc-text-muted)]">
          <a href={authorHref} className="font-semibold text-[var(--accent)] hover:underline">
            {authorName}
          </a>
          <span>· {authorCredentials}</span>
          <span>· Published {formatDate(publishedDate)}</span>
          <span>· Updated {formatDate(updatedDate)}</span>
        </div>

        <div className="mt-6 flex items-center gap-4 border-y border-[var(--border)] py-3">
          <OdooLogo height={56} />
          <p className="text-[0.82rem] leading-[1.5] text-[var(--sgc-text-muted)]">
            The software we work with. Odoo is a trademark of Odoo S.A. Tachimao is independent and not an official Odoo partner.
          </p>
        </div>

        </div>

        {/* Sub-question sections */}
        <div className="mt-6 space-y-6">
          {sections.map((s) => (
            <section key={s.question} className="glass">
              <h2
                style={{ fontFamily: "var(--font-fraunces)" }}
                className="text-[clamp(1.4rem,2.5vw,1.75rem)] font-bold text-[var(--sgc-text-primary)]"
              >
                {s.question}
              </h2>
              <p className="mt-3 text-[1rem] font-medium leading-[1.7] text-[var(--sgc-text-primary)]">
                {s.answer}
              </p>
              {s.detail && (
                <p className="mt-3 text-[0.95rem] leading-[1.75] text-[var(--sgc-text-muted)]">{s.detail}</p>
              )}
              {s.photo && (
                <RevealOnScroll className="mt-6">
                  <Photo photo={s.photo} />
                </RevealOnScroll>
              )}
              {s.table && (
                <div className="mt-5">
                  <DataTable table={s.table} />
                </div>
              )}
            </section>
          ))}
        </div>

        {comparisonTable && (
          <div className="mt-6">
            <DataTable table={comparisonTable} />
          </div>
        )}

        {/* FAQ */}
        <section className="glass mt-6">
          <h2
            style={{ fontFamily: "var(--font-fraunces)" }}
            className="text-[clamp(1.4rem,2.5vw,1.75rem)] font-bold text-[var(--sgc-text-primary)]"
          >
            Frequently asked questions
          </h2>
          <div className="mt-6 space-y-3">
            {faqs.map((faq) => (
              <details
                key={faq.q}
                className="group rounded-2xl border border-[var(--border)] bg-[var(--surface)] transition duration-300 ease-out hover:border-[var(--accent-strong)] open:border-[var(--accent-strong)]"
              >
                <summary className="flex cursor-pointer select-none items-center justify-between gap-4 px-6 py-5 text-[0.98rem] font-semibold text-[var(--sgc-text-primary)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--sgc-cyan)] rounded-2xl">
                  {faq.q}
                  <span aria-hidden className="shrink-0 text-[var(--accent-copper)] transition-transform duration-300 group-open:rotate-45">
                    +
                  </span>
                </summary>
                <p className="border-t border-[var(--border)] px-6 pb-6 pt-4 text-[0.92rem] leading-[1.7] text-[var(--sgc-text-muted)]">
                  {faq.a}
                </p>
              </details>
            ))}
          </div>
        </section>

        {sources && (
          <section className="glass mt-6">
            <h2
              style={{ fontFamily: "var(--font-fraunces)" }}
              className="text-[clamp(1.4rem,2.5vw,1.75rem)] font-bold text-[var(--sgc-text-primary)]"
            >
              Sources
            </h2>
            <ul className="mt-4 grid gap-3 sm:grid-cols-2">
              {sources.map((s) => {
                const host = new URL(s.href).hostname.replace(/^www\./, "");
                return (
                  <li key={s.href}>
                    <a
                      href={s.href}
                      target="_blank"
                      rel="noopener"
                      className="flex h-full items-center gap-4 rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-4 transition-colors hover:border-[var(--accent-strong)]"
                    >
                      <span className="flex w-16 shrink-0 items-center justify-center">
                        {host === "odoo.com" ? (
                          <OdooLogo height={34} />
                        ) : (
                          <span aria-hidden className="flex h-11 w-11 items-center justify-center rounded-full bg-[var(--accent)] text-[1.05rem] font-bold text-[var(--bg)]">
                            {host[0].toUpperCase()}
                          </span>
                        )}
                      </span>
                      <span className="min-w-0">
                        <span className="block text-[0.9rem] font-semibold leading-[1.45] text-[var(--sgc-text-primary)]">{s.label}</span>
                        <span className="mt-1 block text-[0.78rem] text-[var(--sgc-text-muted)]">{host}</span>
                      </span>
                    </a>
                  </li>
                );
              })}
            </ul>
          </section>
        )}

        {/* Internal links */}
        <div className="glass mt-6">
        <nav aria-label="Related pages" className="flex flex-wrap gap-x-6 gap-y-2">
          {internalLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-[0.9rem] font-semibold text-[var(--accent)] hover:underline"
            >
              {link.label} →
            </a>
          ))}
        </nav>

        <div className="mt-6">
          <CtaButton href="/contact">Book a Discovery Call →</CtaButton>
        </div>
        </div>
      </article>
    </main>
  );
}
