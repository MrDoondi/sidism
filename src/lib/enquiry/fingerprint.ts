import { createHash, createHmac } from "node:crypto";

export function hashIp(ip: string, pepper: string): string {
  return createHmac("sha256", pepper).update(ip.trim()).digest("hex");
}

export function submissionFingerprint(email: string, description: string): string {
  const normalised = `${email.trim().toLowerCase()}\n${description.trim().toLowerCase().replace(/\s+/g, " ")}`;
  return createHash("sha256").update(normalised).digest("hex");
}
