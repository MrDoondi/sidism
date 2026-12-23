import { beforeEach, describe, expect, it } from "vitest";
import { GET as getEnquiries, POST as postEnquiry } from "@/app/api/enquiries/route";
import { GET as health } from "@/app/api/health/route";
import { POST as retry } from "@/app/api/internal/enquiries/retry-notifications/route";
import { getDb } from "@/lib/db";
import { ENQUIRY_REFERENCE_PATTERN } from "@/lib/enquiry/reference";
import { enquiryPayload, mailer, resetEnquiryState, submit } from "./helpers";

describe("POST /api/enquiries", () => {
  beforeEach(resetEnquiryState);

  it("stores a valid enquiry and notifies the business", async () => {
    const response = await submit(enquiryPayload());
    expect(response.status).toBe(201);
    const body = await response.json();
    expect(body.reference).toMatch(ENQUIRY_REFERENCE_PATTERN);

    const rows = await getDb().enquiry.findMany();
    expect(rows).toHaveLength(1);
    expect(rows[0].reference).toBe(body.reference);
    expect(rows[0].notifyStatus).toBe("SENT");
    expect(rows[0].ipHash).not.toContain("203.0.113.10");
    expect(mailer.sent).toHaveLength(1);
    expect(mailer.sent[0].to).toBe("enquiries@sidism.test");
  });

  it("rejects an invalid enquiry without storing it", async () => {
    const response = await submit(enquiryPayload({ businessEmail: "nope", privacyConsent: false }));
    expect(response.status).toBe(400);
    const body = await response.json();
    expect(body.fieldErrors.businessEmail).toBeTruthy();
    expect(body.fieldErrors.privacyConsent).toBeTruthy();
    expect(await getDb().enquiry.count()).toBe(0);
  });

  it("keeps the enquiry when email delivery fails and retries later", async () => {
    mailer.failNext = 1;
    const response = await submit(enquiryPayload());
    expect(response.status).toBe(201);
    const [stored] = await getDb().enquiry.findMany();
    expect(stored.notifyStatus).toBe("FAILED");
    expect(stored.lastNotifyError).toBe("MemoryMailerFailure");

    const unauthorised = await retry(
      new Request("http://localhost:3000/api/internal/enquiries/retry-notifications", { method: "POST" }),
    );
    expect(unauthorised.status).toBe(401);

    const retried = await retry(
      new Request("http://localhost:3000/api/internal/enquiries/retry-notifications", {
        method: "POST",
        headers: { authorization: `Bearer ${process.env.CRON_SECRET}` },
      }),
    );
    expect(retried.status).toBe(200);
    expect(await retried.json()).toEqual({ processed: 1, sent: 1, failed: 0 });
    const [after] = await getDb().enquiry.findMany();
    expect(after.notifyStatus).toBe("SENT");
    expect(after.notifyAttempts).toBe(2);
  });

  it("returns the existing reference for a duplicate submission", async () => {
    const payload = enquiryPayload();
    const first = await submit(payload);
    const second = await submit(payload);
    expect(first.status).toBe(201);
    expect(second.status).toBe(409);
    expect((await second.json()).reference).toBe((await first.json()).reference);
    expect(await getDb().enquiry.count()).toBe(1);
    expect(mailer.sent).toHaveLength(1);
  });

  it("stores a single enquiry for concurrent duplicate submissions", async () => {
    const payload = enquiryPayload();
    const responses = await Promise.all([submit(payload), submit(payload), submit(payload)]);
    const statuses = responses.map((response) => response.status).sort();
    expect(statuses).toEqual([201, 409, 409]);
    expect(await getDb().enquiry.count()).toBe(1);
  });

  it("rate limits the sixth submission from the same connection", async () => {
    for (let i = 0; i < 5; i++) {
      expect((await submit(enquiryPayload(), "198.51.100.7")).status).toBe(201);
    }
    const limited = await submit(enquiryPayload(), "198.51.100.7");
    expect(limited.status).toBe(429);
    expect(await getDb().enquiry.count()).toBe(5);
    expect((await submit(enquiryPayload(), "198.51.100.8")).status).toBe(201);
  });

  it("silently discards honeypot submissions", async () => {
    const response = await submit(enquiryPayload({ website: "http://spam.example" }));
    expect(response.status).toBe(201);
    expect(await getDb().enquiry.count()).toBe(0);
    expect(mailer.sent).toHaveLength(0);
  });

  it("silently discards submissions sent too quickly", async () => {
    const response = await submit(enquiryPayload({ formStartedAt: Date.now() }));
    expect(response.status).toBe(201);
    expect(await getDb().enquiry.count()).toBe(0);
  });

  it("rejects oversized and non-JSON bodies", async () => {
    const big = await submit(enquiryPayload({ projectDescription: "x".repeat(20_000) }));
    expect(big.status).toBe(413);
    const form = await postEnquiry(
      new Request("http://localhost:3000/api/enquiries", {
        method: "POST",
        headers: { "content-type": "text/plain" },
        body: "hello",
      }),
    );
    expect(form.status).toBe(415);
  });

  it("does not expose enquiries publicly", async () => {
    expect(getEnquiries().status).toBe(405);
  });

  it("reports database health", async () => {
    const response = await health(new Request("http://localhost:3000/api/health"));
    expect(response.status).toBe(200);
    expect(await response.json()).toEqual({ ok: true });
  });

  it("fails closed when the database is not configured", async () => {
    const saved = process.env.DATABASE_URL;
    delete process.env.DATABASE_URL;
    try {
      const response = await submit(enquiryPayload());
      expect(response.status).toBe(500);
      const text = await response.text();
      expect(text).not.toContain("DATABASE_URL");
      expect(text).not.toContain("example.com");
    } finally {
      process.env.DATABASE_URL = saved;
    }
  });
});
