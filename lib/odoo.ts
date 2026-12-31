// Server-only: writes website enquiries into the CRM.
//
// Uses the same machine user and key as the signup pages (ODOO_L3_API_KEY). In Odoo that user may
// only call crm.lead.tachimao_website_enquiry (module tachimao_lead_agent), which adds one lead.

import { call, Layer3ConfigError, Layer3RequestError } from "@/lib/layer3";

export interface CreateLeadInput {
  /** Short lead title, e.g. "Website enquiry — Ahmed Al Rashid" */
  name: string;
  contactName?: string;
  email?: string;
  phone?: string;
  companyName?: string;
  jobTitle?: string;
  /** HTML body. The "Submitted via tachimao.com" line is what makes the lead agent greet the person. */
  description?: string;
  /** True only when the person ticked the box for news and offers. */
  marketingConsent?: boolean;
}

/** Returns the id of the new lead. Never echo an error from here to the browser. */
export function createLead(input: CreateLeadInput): Promise<number> {
  const values = {
    name: input.name,
    contact_name: input.contactName,
    email_from: input.email,
    phone: input.phone,
    partner_name: input.companyName,
    function: input.jobTitle,
    description: input.description,
    marketing_consent: input.marketingConsent === true,
  };
  return call<number>("tachimao_website_enquiry", { values }, "crm.lead");
}

/** Signup with "Other" as business: opens a support ticket and emails the customer a confirmation. Returns the ticket number. */
export function requestOther(values: Record<string, unknown>): Promise<string> {
  return call<string>("tachimao_website_other", { values }, "crm.lead");
}

export { Layer3ConfigError as OdooConfigError, Layer3RequestError as OdooRequestError };
