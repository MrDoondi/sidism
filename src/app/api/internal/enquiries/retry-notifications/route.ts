import { timingSafeEqual } from "node:crypto";
import { getDb } from "@/lib/db";
import { deliverNotifications } from "@/lib/enquiry/create-enquiry";
import { jsonResponse } from "@/lib/enquiry/http";
import { errorCode, getMailer } from "@/lib/enquiry/notify";

const RETRY_BATCH_SIZE = 25;
const MAX_NOTIFY_ATTEMPTS = 8;

function authorised(request: Request): boolean {
  const secret = process.env.CRON_SECRET;
  if (!secret || secret.length < 16) return false;
  const header = request.headers.get("authorization") ?? "";
  const provided = Buffer.from(header.startsWith("Bearer ") ? header.slice(7) : "");
  const expected = Buffer.from(secret);
  return provided.length === expected.length && timingSafeEqual(provided, expected);
}

export async function POST(request: Request): Promise<Response> {
  if (!authorised(request)) {
    return jsonResponse({ message: "Unauthorised." }, 401);
  }
  try {
    const db = getDb();
    const mailer = getMailer();
    const pending = await db.enquiry.findMany({
      where: {
        OR: [
          { notifyStatus: { in: ["PENDING", "FAILED"] }, notifyAttempts: { lt: MAX_NOTIFY_ATTEMPTS } },
          { customerConfirmStatus: { in: ["PENDING", "FAILED"] } },
        ],
      },
      orderBy: { createdAt: "asc" },
      take: RETRY_BATCH_SIZE,
    });

    let sent = 0;
    let failed = 0;
    for (const enquiry of pending) {
      await deliverNotifications({ db, mailer }, enquiry);
      const updated = await db.enquiry.findUnique({ where: { id: enquiry.id }, select: { notifyStatus: true } });
      if (updated?.notifyStatus === "SENT") sent += 1;
      else failed += 1;
    }
    return jsonResponse({ processed: pending.length, sent, failed }, 200);
  } catch (error) {
    console.error(JSON.stringify({ event: "enquiry.retry_failed", error: errorCode(error) }));
    return jsonResponse({ message: "Retry could not be completed." }, 500);
  }
}

export const GET = POST;
