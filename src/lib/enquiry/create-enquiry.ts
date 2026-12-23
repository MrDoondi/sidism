import { Prisma, type Enquiry, type PrismaClient } from "@prisma/client";
import { submissionFingerprint } from "@/lib/enquiry/fingerprint";
import {
  businessNotification,
  customerConfirmation,
  customerConfirmationEnabled,
  errorCode,
  type Mailer,
} from "@/lib/enquiry/notify";
import { generateEnquiryReference } from "@/lib/enquiry/reference";
import type { EnquiryRequest } from "@/lib/enquiry/schema";

export const DUPLICATE_WINDOW_MS = 15 * 60 * 1000;
export const MIN_FORM_FILL_MS = 2000;
export const SUCCESS_MESSAGE = "Thank you. Your enquiry has been received.";

export type CreateEnquiryResult =
  | { kind: "created"; reference: string }
  | { kind: "duplicate"; reference: string }
  | { kind: "discarded"; reference: string };

export interface EnquiryDeps {
  db: PrismaClient;
  mailer: Mailer;
  now?: () => Date;
}

export function isAutomatedSubmission(input: EnquiryRequest, now: Date): boolean {
  if (input.website.trim() !== "") return true;
  const elapsed = now.getTime() - input.formStartedAt;
  return elapsed < MIN_FORM_FILL_MS;
}

function isUniqueViolation(error: unknown): boolean {
  return error instanceof Prisma.PrismaClientKnownRequestError && error.code === "P2002";
}

export async function createEnquiry(
  deps: EnquiryDeps,
  input: EnquiryRequest,
  ipHash: string,
): Promise<CreateEnquiryResult> {
  const now = deps.now?.() ?? new Date();
  if (isAutomatedSubmission(input, now)) {
    return { kind: "discarded", reference: generateEnquiryReference(now) };
  }

  const fingerprint = submissionFingerprint(input.businessEmail, input.projectDescription);
  const since = new Date(now.getTime() - DUPLICATE_WINDOW_MS);

  let enquiry: Enquiry | null = null;
  let duplicate: Enquiry | null = null;

  for (let attempt = 0; attempt < 5 && !enquiry && !duplicate; attempt++) {
    try {
      const outcome = await deps.db.$transaction(async (tx) => {
        await tx.$executeRaw`SELECT pg_advisory_xact_lock(hashtextextended(${fingerprint}, 0))`;
        const existing = await tx.enquiry.findFirst({
          where: { submissionFingerprint: fingerprint, createdAt: { gte: since } },
          orderBy: { createdAt: "desc" },
        });
        if (existing) return { existing, created: null };
        const created = await tx.enquiry.create({
          data: {
            reference: generateEnquiryReference(now),
            fullName: input.fullName,
            businessEmail: input.businessEmail,
            projectDescription: input.projectDescription,
            companyName: input.companyName ?? null,
            country: input.country ?? null,
            phone: input.phone ?? null,
            serviceCategory: input.serviceCategory ?? null,
            privacyConsent: true,
            ipHash,
            submissionFingerprint: fingerprint,
            createdAt: now,
            customerConfirmStatus: customerConfirmationEnabled() ? "PENDING" : "SKIPPED",
          },
        });
        return { existing: null, created };
      });
      enquiry = outcome.created;
      duplicate = outcome.existing;
    } catch (error) {
      if (!isUniqueViolation(error)) throw error;
    }
  }

  if (duplicate) return { kind: "duplicate", reference: duplicate.reference };
  if (!enquiry) throw new Error("EnquiryReferenceUnavailable");

  await deliverNotifications(deps, enquiry);
  return { kind: "created", reference: enquiry.reference };
}

export async function deliverNotifications(deps: EnquiryDeps, enquiry: Enquiry): Promise<void> {
  const now = deps.now?.() ?? new Date();

  try {
    if (enquiry.notifyStatus !== "SENT") {
      try {
        await deps.mailer.send(businessNotification(enquiry));
        await deps.db.enquiry.update({
          where: { id: enquiry.id },
          data: { notifyStatus: "SENT", notifyAttempts: { increment: 1 }, lastNotifyError: null, lastNotifyAt: now },
        });
      } catch (error) {
        const code = errorCode(error);
        console.error(JSON.stringify({ event: "enquiry.notify_failed", reference: enquiry.reference, error: code }));
        await deps.db.enquiry.update({
          where: { id: enquiry.id },
          data: { notifyStatus: "FAILED", notifyAttempts: { increment: 1 }, lastNotifyError: code, lastNotifyAt: now },
        });
      }
    }

    if (enquiry.customerConfirmStatus === "PENDING" || enquiry.customerConfirmStatus === "FAILED") {
      if (!customerConfirmationEnabled()) {
        await deps.db.enquiry.update({ where: { id: enquiry.id }, data: { customerConfirmStatus: "SKIPPED" } });
        return;
      }
      try {
        await deps.mailer.send(customerConfirmation(enquiry));
        await deps.db.enquiry.update({ where: { id: enquiry.id }, data: { customerConfirmStatus: "SENT" } });
      } catch (error) {
        const code = errorCode(error);
        console.error(JSON.stringify({ event: "enquiry.confirm_failed", reference: enquiry.reference, error: code }));
        await deps.db.enquiry.update({ where: { id: enquiry.id }, data: { customerConfirmStatus: "FAILED" } });
      }
    }
  } catch (error) {
    // The enquiry is already stored; a status-update failure must not fail the submission.
    console.error(JSON.stringify({ event: "enquiry.notify_status_failed", reference: enquiry.reference, error: errorCode(error) }));
  }
}
