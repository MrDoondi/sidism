import { describe, expect, it } from "vitest";
import { enquiryRequestSchema, toFieldErrors } from "@/lib/enquiry/schema";

const valid = {
  fullName: "Asha Rao",
  businessEmail: "asha@example.com",
  projectDescription: "We need help improving our internal order tracking workflow.",
  privacyConsent: true,
  website: "",
  formStartedAt: 1_700_000_000_000,
};

describe("enquiryRequestSchema", () => {
  it("accepts a valid enquiry and normalises optional fields", () => {
    const result = enquiryRequestSchema.parse({ ...valid, businessEmail: "  Asha@Example.COM ", companyName: "  " });
    expect(result.businessEmail).toBe("asha@example.com");
    expect(result.companyName).toBeUndefined();
    expect(result.fullName).toBe("Asha Rao");
  });

  it.each(["fullName", "businessEmail", "projectDescription", "privacyConsent"])("requires %s", (field) => {
    const input: Record<string, unknown> = { ...valid };
    delete input[field];
    const result = enquiryRequestSchema.safeParse(input);
    expect(result.success).toBe(false);
    if (!result.success) {
      expect(toFieldErrors(result.error)[field as keyof ReturnType<typeof toFieldErrors>]).toBeTruthy();
    }
  });

  it("rejects an invalid email address", () => {
    const result = enquiryRequestSchema.safeParse({ ...valid, businessEmail: "not-an-email" });
    expect(result.success).toBe(false);
  });

  it("requires privacy consent to be true", () => {
    const result = enquiryRequestSchema.safeParse({ ...valid, privacyConsent: false });
    expect(result.success).toBe(false);
  });

  it("rejects values beyond the maximum lengths", () => {
    expect(enquiryRequestSchema.safeParse({ ...valid, fullName: "a".repeat(121) }).success).toBe(false);
    expect(enquiryRequestSchema.safeParse({ ...valid, projectDescription: "a".repeat(4001) }).success).toBe(false);
    expect(enquiryRequestSchema.safeParse({ ...valid, companyName: "a".repeat(161) }).success).toBe(false);
  });

  it("accepts optional fields when provided", () => {
    const result = enquiryRequestSchema.parse({
      ...valid,
      companyName: "Rao Traders",
      country: "India",
      phone: "+91 98765 43210",
      serviceCategory: "TECHNOLOGY",
    });
    expect(result.companyName).toBe("Rao Traders");
    expect(result.country).toBe("India");
    expect(result.phone).toBe("+91 98765 43210");
    expect(result.serviceCategory).toBe("TECHNOLOGY");
  });

  it("rejects an unknown service category", () => {
    expect(enquiryRequestSchema.safeParse({ ...valid, serviceCategory: "OTHER" }).success).toBe(false);
  });

  it("rejects unexpected fields", () => {
    expect(enquiryRequestSchema.safeParse({ ...valid, admin: true }).success).toBe(false);
  });
});
