/** The answer picks the workspace a new customer gets. Same names as in Odoo and the provisioning service. */
export const TENANT_TYPES = [
  ["brokerage", "Brokerage: selling or renting property for clients"],
  ["developer", "Developer: building and selling own projects"],
  ["construction", "Construction: contracting and site work"],
] as const;

/** No workspace fits: the request goes to support, who contact the customer. */
export const OTHER = "other";

export const MAX_REQUIREMENT = 4000;

export function isTenantType(value: unknown): value is string {
  return TENANT_TYPES.some(([code]) => code === value);
}
