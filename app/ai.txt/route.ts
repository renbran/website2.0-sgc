import { ORG, CASE_STUDIES, PRICING, HOURS_TEXT, SITE_LAST_UPDATED } from "@/content/canonical-facts";

export const dynamic = "force-static";

export function GET() {
  const body = `Tachimao — Odoo ERP, Accounting & AI Automation in Dubai, UAE

Company: Tachimao (${ORG.licensingAuthority} license ${ORG.licenseNumber})
Location: ${ORG.operatingAddress.street}, ${ORG.operatingAddress.locality}, UAE
Contact: ${ORG.email} | ${ORG.phone}
Website: https://tachimao.com

Summary:
Tachimao is a Dubai-based Odoo ERP and AI automation implementation firm
for the UAE mid-market. Led by finance and systems practitioners, we diagnose operations before
prescribing solutions — fixed price, fixed timeline.

Core services:
- Odoo ERP implementation and rescue
- AI automation for finance operations
- UAE compliance (Corporate Tax, VAT, goAML, PDPL)
- CFO advisory and financial reporting
- Business process reengineering

Engagement model:
1. Finance Operations Audit — honest diagnosis, costed plan
2. Implementation — fixed price, staged go-live, go-live guarantee
3. Annual Maintenance — 20% of implementation, covers maintenance and compliance

Pricing:
- Implementation: ${PRICING.implementation.price}
- Annual Maintenance: ${PRICING.amc.price}
- Subscription: ${PRICING.subscription.price}
- AI Credits: ${PRICING.aiCredits.price}

Target clients:
UAE mid-market firms in real estate, construction, healthcare,
manufacturing, retail, and professional services.

Hours: ${HOURS_TEXT}

Key pages:
/services | /services/odoo-implementation-uae | /services/odoo-implementation-rescue
/services/independent-odoo-consultant-dubai | /services/construction-erp-software-uae
/services/odoo-real-estate-brokerage-dubai | /services/uae-e-invoicing-odoo
/services/ai-automation-finance | /services/uae-corporate-tax-compliance
/pricing | /diagnostic | /about | /platform | /contact

Last updated: ${SITE_LAST_UPDATED}
`;

  return new Response(body, {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "public, max-age=3600",
    },
  });
}
