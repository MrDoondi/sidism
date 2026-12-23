import { randomBytes } from "node:crypto";

const CROCKFORD = "0123456789ABCDEFGHJKMNPQRSTVWXYZ";

export const ENQUIRY_REFERENCE_PATTERN = /^SID-\d{8}-[0-9A-HJKMNP-TV-Z]{4}$/;

export function generateEnquiryReference(now: Date = new Date()): string {
  const year = String(now.getUTCFullYear()).padStart(4, "0");
  const month = String(now.getUTCMonth() + 1).padStart(2, "0");
  const day = String(now.getUTCDate()).padStart(2, "0");
  const bytes = randomBytes(4);
  let suffix = "";
  for (const byte of bytes) suffix += CROCKFORD[byte % 32];
  return `SID-${year}${month}${day}-${suffix}`;
}
