import { ORG, CASE_STUDIES, PRICING, HOURS_TEXT, SITE_LAST_UPDATED } from "@/content/canonical-facts";

export const dynamic = "force-static";

export function GET() {
  const body = `# Tachimao

> Tachimao. A ${ORG.licensingAuthority}-licensed
> (license ${ORG.licenseNumber}) Odoo ERP and AI automation implementation firm
> based in Dubai, UAE. Led by finance and systems practitioners.

## What we do
- Odoo ERP implementation and rescue of failed implementations
- AI and document-processing automation for finance operations
- Monthly financial reporting, management accounts, audit readiness
- UAE e-invoicing integration: customizing and connecting the Odoo e-invoicing module (system integrator, not an Accredited Service Provider)
- UAE compliance: Corporate Tax, VAT, ESR, goAML, PDPL

## Who we are
A practitioner-led firm: people who have run UAE finance functions ourselves and now build Odoo ERP and AI automation for
mid-market companies. We do not publish individual practitioner names.

## Commercial model
Fixed price, fixed timeline. Diagnosis before prescription. Three layers:
- ${PRICING.implementation.label} (${PRICING.implementation.tagline}): ${PRICING.implementation.price}. ${PRICING.implementation.detail}
${PRICING.implementation.tiers.map((t, i) => `  - Tier ${i + 1} — ${t.name}: ${t.price}. ${t.detail}`).join("\n")}
- ${PRICING.amc.label} (${PRICING.amc.tagline}): ${PRICING.amc.price}. ${PRICING.amc.detail}
- ${PRICING.subscription.label} (${PRICING.subscription.tagline}): ${PRICING.subscription.price}. ${PRICING.subscription.detail}

Free 14-day trial: ${ORG.url}/subscribe?trial=1. Machine pricing file: ${ORG.url}/pricing.md

## Verified client outcomes (clients anonymized on request)
${CASE_STUDIES.map((c) => `- ${c.publicLabel} (${c.sector}, ${c.scale}): ${c.headline}`).join("\n")}

Full case studies and reference calls available on request.

## Service area
${ORG.serviceArea.join(", ")}

## Contact
- Email: ${ORG.email}
- Phone / WhatsApp: ${ORG.phone}
- Registered: ${ORG.registeredAddress.premises}, ${ORG.registeredAddress.locality}, UAE
- Operating office: ${ORG.operatingAddress.street}, ${ORG.operatingAddress.locality}, UAE
- Hours: ${HOURS_TEXT}

## Key pages
- Services: ${ORG.url}/services
- Pricing: ${ORG.url}/pricing
- Machine pricing file: ${ORG.url}/pricing.md
- Full context file: ${ORG.url}/llms-full.txt
- Case studies (clients anonymized): ${ORG.url}/case-studies
- Odoo implementation cost: ${ORG.url}/services/odoo-implementation-uae
- Odoo for real estate brokerages: ${ORG.url}/services/odoo-real-estate-brokerage-dubai
- Construction ERP software for UAE contractors (BOQ, retention, certificates): ${ORG.url}/services/construction-erp-software-uae
- UAE e-invoicing in Odoo (dates, current fines): ${ORG.url}/services/uae-e-invoicing-odoo
- Odoo partner or independent consultant (fixed price vs hour packs): ${ORG.url}/services/independent-odoo-consultant-dubai
- Odoo implementation rescue: ${ORG.url}/services/odoo-implementation-rescue
- AI automation for finance: ${ORG.url}/services/ai-automation-finance
- UAE Corporate Tax in Odoo: ${ORG.url}/services/uae-corporate-tax-compliance
- Outsourced financial reporting: ${ORG.url}/services/outsourced-financial-reporting
- Diagnostic: ${ORG.url}/diagnostic
- About: ${ORG.url}/about
- Platform: ${ORG.url}/platform
- Contact: ${ORG.url}/contact

Last updated: ${SITE_LAST_UPDATED}
`;
  return new Response(body, {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "public, max-age=3600",
    },
  });
}
