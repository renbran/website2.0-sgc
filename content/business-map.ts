// The homepage map: departments, and the three things we fix in each one.
// Every proof line is a figure from content/canonical-facts.ts or a published
// service page. Do not add a result here that is not sourced there.
import { CASE_STUDIES, PRICING } from "./canonical-facts";

const large = CASE_STUDIES.find((c) => c.id === "dubai-brokerage-900")!.metrics;
const mid = CASE_STUDIES.find((c) => c.id === "uae-brokerage-65")!.metrics;

export type MapItem = {
  id: string;
  name: string;
  today: string;
  build: string;
  proof?: string;
  href: string;
  linkLabel: string;
};
export type Department = {
  id: string;
  name: string;
  line: string;
  /** Block position on the 3x3 plan; the centre (1,1) is the shared database. */
  at: [number, number];
  /** Left, right and front building, in that order. */
  items: [MapItem, MapItem, MapItem];
};

const BROKERAGE = "/services/odoo-real-estate-brokerage-dubai";
const IMPLEMENT = "/services/odoo-implementation-uae";
const AI = "/services/ai-automation-finance";

export const DEPARTMENTS: Department[] = [
  {
    id: "sales",
    name: "Sales",
    line: "Know who enquired, who is handling it and what was promised.",
    at: [0, 2],
    items: [
      {
        id: "leads",
        name: "Enquiries",
        today: "Enquiries sit in different phones and inboxes. Some never get a reply.",
        build: "Each enquiry goes into one list, with an owner and a next step your manager can see.",
        href: IMPLEMENT,
        linkLabel: "How an Odoo setup works",
      },
      {
        id: "quotes",
        name: "Quotations",
        today: "Quotes are typed from an old file, and the invoice is typed again later.",
        build: "The approved quotation becomes the order and then the invoice, so nobody retypes it.",
        href: IMPLEMENT,
        linkLabel: "How an Odoo setup works",
      },
      {
        id: "crm",
        name: "Your current CRM",
        today: "Your agents like their CRM, but finance cannot see what is in it.",
        build: "Keep the CRM. We connect it to Odoo, so a closed deal reaches finance by itself.",
        proof: "We did this for a brokerage with about 900 agents, linking Bitrix to Odoo.",
        href: BROKERAGE,
        linkLabel: "Odoo for brokerages",
      },
    ],
  },
  {
    id: "operations",
    name: "Operations",
    line: "Follow each deal, project and order from start to finish.",
    at: [0, 1],
    items: [
      {
        id: "deals",
        name: "Property deals",
        today: "The contract, client papers and payments for one deal are kept in separate places.",
        build: "One record per deal holds the client, property, documents, invoice, payment and commission.",
        proof: `A 65-person brokerage cut manual work by ${mid.manualWorkReduction}.`,
        href: BROKERAGE,
        linkLabel: "Odoo for brokerages",
      },
      {
        id: "projects",
        name: "Projects",
        today: "Project costs are pieced together from spreadsheets after the money is spent.",
        build: "Budgets, purchases and invoices are recorded against the project as they happen.",
        proof: "A UAE contractor on government projects replaced spreadsheets and Zoho with one system.",
        href: "/case-studies/construction-erp-vat-readiness",
        linkLabel: "Read the contractor's story",
      },
      {
        id: "stock",
        name: "Stock and purchasing",
        today: "Nobody is sure what is in the store until someone goes and counts it.",
        build: "Purchase orders, deliveries and supplier bills update the same stock figure.",
        href: IMPLEMENT,
        linkLabel: "How an Odoo setup works",
      },
    ],
  },
  {
    id: "finance",
    name: "Finance",
    line: "Send invoices on time, collect them and close the month sooner.",
    at: [1, 0],
    items: [
      {
        id: "collections",
        name: "Invoices and collections",
        today: "Deals close, but the invoice goes out late or nobody chases it.",
        build: "Invoices are created from the deal, and unpaid ones are listed for follow-up.",
        proof: `A Dubai brokerage recovered ${large.invoicesRecovered.value} in unpaid invoices in ${large.invoicesRecovered.window}.`,
        href: "/case-studies/dubai-brokerage-72m-recovered",
        linkLabel: "Read how it was recovered",
      },
      {
        id: "commissions",
        name: "Commissions",
        today: "Splits are worked out in a spreadsheet, and agents dispute the result.",
        build: "Your commission rules run by themselves when the client pays, and the working is visible.",
        proof: "A Dubai brokerage with about 900 agents now has 90% fewer commission disputes.",
        href: BROKERAGE,
        linkLabel: "Odoo for brokerages",
      },
      {
        id: "reports",
        name: "Management reports",
        today: "You ask how the month is going and get an answer days later.",
        build: "Cash, sales and unpaid invoices are on one screen, taken from the live records.",
        proof: "Account reconciliation took about 80% less time for one client.",
        href: "/services/outsourced-financial-reporting",
        linkLabel: "How reporting works",
      },
    ],
  },
  {
    id: "compliance",
    name: "Compliance",
    line: "Keep records in the form the UAE authorities ask for.",
    at: [2, 0],
    items: [
      {
        id: "tax",
        name: "VAT and Corporate Tax",
        today: "Tax figures are rebuilt by hand before each filing.",
        build: "Tax codes are set up once in Odoo, so the return comes from the same entries as your accounts.",
        proof: "A contractor avoided overpaying AED 10,000 to 12,000 of VAT on each repeat filing.",
        href: "/services/uae-corporate-tax-compliance",
        linkLabel: "Corporate Tax in Odoo",
      },
      {
        id: "einvoicing",
        name: "E-invoicing",
        today: "A PDF does not count as an e-invoice under the UAE rules.",
        build:
          "We customise the Odoo e-invoicing module and connect it to the Accredited Service Provider you choose. The provider reports to the tax authority.",
        href: "/services/uae-e-invoicing-odoo",
        linkLabel: "Dates, fines and steps",
      },
      {
        id: "aml",
        name: "Client checks",
        today: "Client ID papers arrive by message and are hard to find at an inspection.",
        build: "Clients fill in a secure form, get an anti-money-laundering screening, and the record is kept.",
        href: IMPLEMENT,
        linkLabel: "How an Odoo setup works",
      },
    ],
  },
  {
    id: "people",
    name: "People",
    line: "Staff records, pay and approvals without the paper.",
    at: [2, 1],
    items: [
      {
        id: "records",
        name: "Staff records",
        today: "Contracts, visas and leave balances are spread over folders and spreadsheets.",
        build: "Each employee has one file for documents, leave and history.",
        href: IMPLEMENT,
        linkLabel: "How an Odoo setup works",
      },
      {
        id: "payroll",
        name: "Payroll",
        today: "Payroll is recalculated each month, and one mistake affects someone's salary.",
        build: "Payroll is prepared from the staff records, with the WPS file ready for your bank.",
        href: "/accounting",
        linkLabel: "Accounting packages",
      },
      {
        id: "requests",
        name: "Leave and expenses",
        today: "Requests are agreed in a chat and forgotten by payday.",
        build: "Staff send the request in the system, a manager approves it, and payroll sees it.",
        href: IMPLEMENT,
        linkLabel: "How an Odoo setup works",
      },
    ],
  },
  {
    id: "ai",
    name: "AI assistants",
    line: "AI does the typing and sorting. A person approves the result.",
    at: [1, 2],
    items: [
      {
        id: "reading",
        name: "Reading documents",
        today: "Someone types invoice and ID details into the system by hand.",
        build: "AI reads the document and fills in the fields. A person checks each one before it is used.",
        proof: "Published cost: AED 0.05 per document.",
        href: AI,
        linkLabel: "What AI can and cannot do",
      },
      {
        id: "summaries",
        name: "Summaries",
        today: "Long contracts and reports wait until someone has time to read them.",
        build: "You get a short summary to review, next to the original document.",
        proof: `Scanning and summarising a page costs about ${PRICING.aiCredits.examples.documentOcrSummary}.`,
        href: AI,
        linkLabel: "What AI can and cannot do",
      },
      {
        id: "routing",
        name: "Sending for approval",
        today: "Requests wait in an inbox because nobody knows who should sign.",
        build: "Low-risk requests go to the right person automatically. That person still decides.",
        href: AI,
        linkLabel: "What AI can and cannot do",
      },
    ],
  },
];
