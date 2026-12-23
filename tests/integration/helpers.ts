import { POST } from "@/app/api/enquiries/route";
import { getDb } from "@/lib/db";
import { MemoryMailer, setMailer } from "@/lib/enquiry/notify";

export const mailer = new MemoryMailer();

export async function resetEnquiryState(): Promise<void> {
  const db = getDb();
  await db.enquiry.deleteMany();
  await db.rateLimitBucket.deleteMany();
  mailer.reset();
  setMailer(mailer);
}

let counter = 0;

export function enquiryPayload(overrides: Record<string, unknown> = {}): Record<string, unknown> {
  counter += 1;
  return {
    fullName: "Asha Rao",
    businessEmail: `asha${counter}@example.com`,
    projectDescription: `We need help improving our internal order tracking workflow number ${counter}.`,
    privacyConsent: true,
    website: "",
    formStartedAt: Date.now() - 10_000,
    ...overrides,
  };
}

export function enquiryRequest(body: unknown, ip = "203.0.113.10"): Request {
  return new Request("http://localhost:3000/api/enquiries", {
    method: "POST",
    headers: { "content-type": "application/json", "x-forwarded-for": ip },
    body: JSON.stringify(body),
  });
}

export async function submit(body: unknown, ip?: string): Promise<Response> {
  return POST(enquiryRequest(body, ip));
}
