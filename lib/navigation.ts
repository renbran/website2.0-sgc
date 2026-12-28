// Single source for the site's page menu: the navbar and the footer both render
// from this list, so labels and targets cannot drift apart. Every entry is a real
// page route. The footer deliberately appends one extra target (the
// absolute /#faq shortcut) — absolute anchors are correct here because they resolve from any page, unlike bare "#section" links.

export type NavItem = { label: string; href: string; description?: string };
/** A top-level entry that opens a dropdown of pages instead of linking itself. */
export type NavGroup = { label: string; items: NavItem[] };
export type NavEntry = NavItem | NavGroup;

export const isNavGroup = (entry: NavEntry): entry is NavGroup => "items" in entry;

// Two products: the Real Estate ERP (hosted subscription or a full implementation)
// and the accounting packages. Subscribe offers the signup for each.
export const PRIMARY_NAV: NavEntry[] = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about", description: "Odoo ERP consultants in Dubai" },
  {
    label: "Real Estate ERP",
    items: [
      { label: "Brokerage Ready ERP", href: "/pricing", description: "Hosted workspace, priced per company. Start with 14 days free." },
      { label: "Odoo for Brokerages", href: "/services/odoo-real-estate-brokerage-dubai", description: "Deals, invoicing and commissions behind your CRM" },
      { label: "Full Implementation", href: "/services/odoo-implementation-uae", description: "Fixed-price Odoo build for your operation, with a staged go-live." },
      { label: "Platform", href: "/platform", description: "What the Layer 3 system includes" },
    ],
  },
  {
    label: "Services",
    items: [
      { label: "Construction ERP", href: "/services/construction-erp-software-uae", description: "Budgets, variations, subcontractors, site store" },
      { label: "E-Invoicing", href: "/services/uae-e-invoicing-odoo", description: "Get your Odoo ready for UAE e-invoicing" },
      { label: "Project Rescue", href: "/services/odoo-implementation-rescue", description: "Stuck Odoo project? Get it moving again" },
      { label: "Independent Odoo Consultant", href: "/services/independent-odoo-consultant-dubai", description: "Fixed price. No hour packs" },
      { label: "Corporate Tax", href: "/services/uae-corporate-tax-compliance", description: "Books and records ready for filing" },
      { label: "Financial Reporting", href: "/services/outsourced-financial-reporting", description: "Clear monthly numbers for owners" },
      { label: "AI Automation", href: "/services/ai-automation-finance", description: "Less typing for your finance team" },
      { label: "Case Studies", href: "/case-studies", description: "What changed for real UAE companies" },
      { label: "Free Business Check", href: "/diagnostic", description: "8 minutes. See where time and money go" },
      { label: "All Services", href: "/services", description: "See everything on one page" },
    ],
  },
  { label: "Accounting", href: "/accounting", description: "Monthly accounting packages from AED 399" },
  {
    label: "Subscribe",
    items: [
      { label: "Real Estate ERP signup", href: "/subscribe", description: "Start your 14-day free trial. Nothing is charged today." },
      { label: "Accounting signup", href: "/accounting/subscribe", description: "Pay online. Your portal opens as soon as payment clears." },
    ],
  },
  { label: "Contact", href: "/contact", description: "Email, WhatsApp, the office address" },
];

/** Every page in the menu, dropdowns flattened, in menu order (the footer lists these). */
export const NAV_LINKS: NavItem[] = PRIMARY_NAV.flatMap((entry) => (isNavGroup(entry) ? entry.items : [entry]));

export const APP_PORTAL_URL = "https://app.tachimao.com/web/login";

/** A menu item is current on its own page and on the pages below it (/subscribe/done). */
export function isActivePath(pathname: string | null, href: string): boolean {
  if (!pathname) return false;
  if (href === "/") return pathname === "/";
  return pathname === href || pathname.startsWith(href + "/");
}
