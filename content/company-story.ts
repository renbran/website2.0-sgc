// Company story: used on /about and in the short strip on other pages.
//
// DRAFTS: `draft` marks a placeholder that the founder has not confirmed yet.
// Draft events carry a visible tag on previews and are left out of the live
// site (see `storyEvents`). To publish one, correct it and delete its `draft` line.

export const GOAL = "Give growing companies in the UAE one system they can trust, at a price agreed before the work starts.";
export const VISION = "Any owner can open one screen, on any day, and see where the business really stands.";
export const PRINCIPLE = "We look before we suggest. A good finance lead studies your numbers the way a doctor reads a chart: with training, with doubt, and without an opinion yet.";

export type StoryEvent = {
  when: string;
  title: string;
  body: string;
  draft?: string;
  /** Client events only. */
  client?: { who: string; problem: string; built: string; result: string; care: string; href: string };
};

const EVENTS: StoryEvent[] = [
  {
    when: "September 2022",
    title: "We start in Dubai",
    body: "Finance and systems people begin working as one team. The reason was simple: companies were buying software before anyone had looked at the problem.",
    draft: "Month is an estimate",
  },
  {
    when: "March 2023",
    title: "Our first client arrives",
    body: "A construction contractor working on government projects needed proper control over its records.",
    draft: "Date, order and months are examples",
    client: {
      who: "UAE construction contractor",
      problem: "Spreadsheets and Zoho could not give the controls that government projects need, and a VAT return had been filed incorrectly.",
      built: "One system that follows each project from start to finish.",
      result: "The audit trail is in place, and the repeat filing mistake is gone.",
      care: "45 months",
      href: "/case-studies/construction-erp-vat-readiness",
    },
  },
  {
    when: "May 2024",
    title: "Our Dubai free-zone licence is issued",
    body: "The licence we trade under today is dated 7 May 2024. Ask for a copy and we will send it to you.",
  },
  {
    when: "September 2024",
    title: "A brokerage gets its week back",
    body: "Eleven back-office staff were spending about 248 hours a week on repeated admin work.",
    draft: "Date and months are examples",
    client: {
      who: "65-person UAE brokerage",
      problem: "The same deal was typed several times, and invoices and commissions were often disputed.",
      built: "Odoo from enquiry to payment, joined to the Bitrix CRM they already used.",
      result: "75% less manual work. The system paid for itself in 2.2 months.",
      care: "27 months",
      href: "/case-studies/uae-brokerage-445-roi",
    },
  },
  {
    when: "March 2025",
    title: "AED 72 million comes back",
    body: "Our largest client so far. The situation was urgent, so we built the system in six to seven weeks, Sundays included.",
    draft: "Date and months are examples",
    client: {
      who: "Dubai brokerage with about 900 agents",
      problem: "Invoices from 2020 to 2022 had never been fully collected, and commission disputes were common.",
      built: "Bitrix joined to Odoo, with commissions worked out by the client's own rules.",
      result: "AED 72 million in unpaid invoices recovered in seven months.",
      care: "21 months",
      href: "/case-studies/dubai-brokerage-72m-recovered",
    },
  },
  {
    when: "October 2026",
    title: "We put our results in writing",
    body: "We publish three signed case studies. Client names stay private, and we arrange reference calls under NDA.",
  },
  {
    when: "December 2026",
    title: "We become Tachimao",
    body: "One name for everything we do: systems, accounting and AI. The team and the way we work stay the same.",
  },
  {
    when: "Next",
    title: "Ready for e-invoicing in 2027",
    body: "UAE e-invoicing rules reach most businesses during 2027. Our goal is that every client is ready before their own deadline.",
  },
];

/** The live site never shows a placeholder. Call from server components only. */
export const storyEvents = () => (process.env.VERCEL_ENV === "production" ? EVENTS.filter((e) => !e.draft) : EVENTS);
