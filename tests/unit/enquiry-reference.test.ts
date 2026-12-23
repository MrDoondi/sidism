import { describe, expect, it } from "vitest";
import { ENQUIRY_REFERENCE_PATTERN, generateEnquiryReference } from "@/lib/enquiry/reference";
import { hashIp, submissionFingerprint } from "@/lib/enquiry/fingerprint";

describe("enquiry reference", () => {
  it("uses the SID-YYYYMMDD-XXXX format in UTC", () => {
    const reference = generateEnquiryReference(new Date("2026-12-23T23:30:00Z"));
    expect(reference).toMatch(ENQUIRY_REFERENCE_PATTERN);
    expect(reference.startsWith("SID-20261223-")).toBe(true);
  });

  it("produces varied references", () => {
    const now = new Date("2026-12-23T00:00:00Z");
    const seen = new Set(Array.from({ length: 200 }, () => generateEnquiryReference(now)));
    expect(seen.size).toBeGreaterThan(150);
  });
});

describe("fingerprint helpers", () => {
  it("hashes an IP without exposing it", () => {
    const hash = hashIp("203.0.113.9", "pepper-pepper-pepper-pepper-pepper");
    expect(hash).toMatch(/^[0-9a-f]{64}$/);
    expect(hash).not.toContain("203.0.113.9");
    expect(hash).toBe(hashIp("203.0.113.9", "pepper-pepper-pepper-pepper-pepper"));
    expect(hash).not.toBe(hashIp("203.0.113.9", "another-pepper-another-pepper-xx"));
  });

  it("treats equivalent email and description as the same submission", () => {
    const a = submissionFingerprint("Asha@Example.com", "We need help with our order tracking workflow.");
    const b = submissionFingerprint(" asha@example.com ", "  we need help with our  order tracking workflow. ");
    expect(a).toBe(b);
    expect(a).not.toBe(submissionFingerprint("asha@example.com", "A different project description entirely."));
  });
});
