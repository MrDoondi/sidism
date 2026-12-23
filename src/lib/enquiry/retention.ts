import type { PrismaClient } from "@prisma/client";
import { ENQUIRY_RETENTION_MONTHS } from "@/content/legal";

export function retentionCutoff(now: Date = new Date(), months = ENQUIRY_RETENTION_MONTHS): Date {
  const cutoff = new Date(now);
  cutoff.setUTCMonth(cutoff.getUTCMonth() - months);
  return cutoff;
}

/** Deletes unconverted enquiries (status NEW or IN_REVIEW) older than the retention period. */
export async function purgeExpiredEnquiries(db: PrismaClient, now: Date = new Date()): Promise<number> {
  const result = await db.enquiry.deleteMany({
    where: { status: { in: ["NEW", "IN_REVIEW"] }, createdAt: { lt: retentionCutoff(now) } },
  });
  await db.rateLimitBucket.deleteMany({ where: { expiresAt: { lt: now } } });
  return result.count;
}

/** Erases every enquiry submitted from a given business email address. */
export async function eraseEnquiriesForEmail(db: PrismaClient, email: string): Promise<number> {
  const result = await db.enquiry.deleteMany({ where: { businessEmail: email.trim().toLowerCase() } });
  return result.count;
}
