import { beforeEach, describe, expect, it } from "vitest";
import { GET as getEnquiries, POST as postEnquiry } from "@/app/api/enquiries/route";
import { GET as health } from "@/app/api/health/route";
import { POST as retry } from "@/app/api/internal/enquiries/retry-notifications/route";
import { getDb } from "@/lib/db";
import { purgeExpiredEnquiries } from "@/lib/enquiry/retention";
import { enquiryPayload, mailer, resetEnquiryState, submit } from "./helpers";

describe("launch gate", () => {
  beforeEach(resetEnquiryState);

  it("serves health and refuses public reads of enquiries", async () => {
    const healthResponse = await health(new Request("http://localhost:3000/api/health"));
    expect(healthResponse.status).toBe(200);
    expect(getEnquiries().status).toBe(405);
  });

  it("runs the enquiry pipeline through storage, failure and retry", async () => {
    mailer.failNext = 1;
    const response = await submit(enquiryPayload(), "192.0.2.20");
    expect(response.status).toBe(201);
    const { reference } = await response.json();
    const stored = await getDb().enquiry.findUniqueOrThrow({ where: { reference } });
    expect(stored.notifyStatus).toBe("FAILED");

    const retried = await retry(
      new Request("http://localhost:3000/api/internal/enquiries/retry-notifications", {
        method: "POST",
        headers: { authorization: `Bearer ${process.env.CRON_SECRET}` },
      }),
    );
    expect(retried.status).toBe(200);
    const after = await getDb().enquiry.findUniqueOrThrow({ where: { reference } });
    expect(after.notifyStatus).toBe("SENT");
    expect(mailer.sent).toHaveLength(1);
  });

  it("rejects cross-origin submissions", async () => {
    const response = await postEnquiry(
      new Request("http://localhost:3000/api/enquiries", {
        method: "POST",
        headers: { "content-type": "application/json", origin: "https://attacker.example" },
        body: JSON.stringify(enquiryPayload()),
      }),
    );
    expect(response.status).toBe(403);
    expect(await getDb().enquiry.count()).toBe(0);
  });

  it("purges only unconverted enquiries older than the retention period", async () => {
    await submit(enquiryPayload(), "192.0.2.30");
    await submit(enquiryPayload(), "192.0.2.31");
    const [old] = await getDb().enquiry.findMany({ orderBy: { createdAt: "asc" }, take: 1 });
    await getDb().enquiry.update({ where: { id: old.id }, data: { createdAt: new Date("2020-01-01T00:00:00Z") } });
    expect(await purgeExpiredEnquiries(getDb())).toBe(1);
    expect(await getDb().enquiry.count()).toBe(1);
  });
});
