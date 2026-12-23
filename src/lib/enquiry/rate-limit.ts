import type { PrismaClient } from "@prisma/client";

export const RATE_LIMIT_MAX = 5;
export const RATE_LIMIT_WINDOW_MS = 15 * 60 * 1000;

export async function consumeRateLimit(db: PrismaClient, ipHash: string, now: Date = new Date()): Promise<boolean> {
  const key = `enquiry:${ipHash}`;
  const expiresAt = new Date(now.getTime() + RATE_LIMIT_WINDOW_MS);
  const rows = await db.$queryRaw<{ count: number }[]>`
    INSERT INTO rate_limit_buckets (key, count, expires_at)
    VALUES (${key}, 1, ${expiresAt})
    ON CONFLICT (key) DO UPDATE SET
      count = CASE WHEN rate_limit_buckets.expires_at <= ${now} THEN 1 ELSE rate_limit_buckets.count + 1 END,
      expires_at = CASE WHEN rate_limit_buckets.expires_at <= ${now} THEN ${expiresAt} ELSE rate_limit_buckets.expires_at END
    RETURNING count`;
  return (rows[0]?.count ?? 0) <= RATE_LIMIT_MAX;
}
