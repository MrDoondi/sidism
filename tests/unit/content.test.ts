import { describe, expect, it } from "vitest";
import { faqs } from "@/content/faqs";
import { privacyPolicy, termsOfService } from "@/content/legal";
import { methodology } from "@/content/methodology";
import { services } from "@/content/services";
import { launchPages, site } from "@/content/site";

describe("content modules", () => {
  it("uses the recommended tagline", () => {
    expect(site.tagline).toBe("Understand the Challenge. Deliver the Solution.");
  });

  it("lists the three launch service categories", () => {
    expect(services.map((service) => service.title)).toEqual([
      "Technology & Software Solutions",
      "AI & Workflow Automation",
      "Digital Business Solutions",
    ]);
  });

  it("lists the seven methodology stages in order", () => {
    expect(methodology.map((stage) => stage.name)).toEqual([
      "Discover",
      "Analyse",
      "Propose",
      "Build",
      "Test",
      "Deliver",
      "Support",
    ]);
  });

  it("gives every launch page a unique title and description", () => {
    expect(new Set(launchPages.map((page) => page.title)).size).toBe(launchPages.length);
    expect(new Set(launchPages.map((page) => page.description)).size).toBe(launchPages.length);
    expect(launchPages).toHaveLength(7);
  });

  it("keeps copy free of placeholder text and unsupported claims", () => {
    const copy = JSON.stringify([faqs, services, methodology, launchPages, privacyPolicy("a@b.c"), termsOfService("a@b.c")]);
    expect(copy).not.toMatch(/lorem|ipsum|todo|placeholder|tbd/i);
    expect(copy).not.toMatch(/years of experience|certified|award-winning|trusted by \d+/i);
  });

  it("documents enquiry retention and the privacy contact", () => {
    const text = JSON.stringify(privacyPolicy("privacy@sidism.test"));
    expect(text).toContain("12 months");
    expect(text).toContain("privacy@sidism.test");
  });
});
