import { createHash } from "node:crypto";
import { isSheetsConfigured, saveLeadToSheet, type SheetLead } from "./google-sheets";

export const TARGET_PROJECT_SLUG = "orchard-park-by-caivan";
export const TARGET_DOMAIN = "orchardparkbycaivan.com";
export const isLeadStorageConfigured = isSheetsConfigured;

export function hashIp(ip: string | null): string | null {
  const salt = process.env.LEAD_IP_SALT?.trim();
  if (!ip || !salt) return null;
  return createHash("sha256").update(`${salt}:${ip}`).digest("hex").slice(0, 32);
}

export function saveLead(lead: Omit<SheetLead, "project" | "domain">): Promise<boolean> {
  return saveLeadToSheet({ ...lead, project: TARGET_PROJECT_SLUG, domain: TARGET_DOMAIN });
}
