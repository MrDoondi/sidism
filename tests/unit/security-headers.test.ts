import { describe, expect, it } from "vitest";
import { buildSecurityHeaders } from "@/lib/security/headers";

describe("buildSecurityHeaders", () => {
  it("sets the core security headers", () => {
    const headers = Object.fromEntries(
      buildSecurityHeaders({ isDev: false, isHttps: true }).map((header) => [header.key, header.value]),
    );
    expect(headers["Content-Security-Policy"]).toContain("frame-ancestors 'none'");
    expect(headers["Content-Security-Policy"]).toContain("upgrade-insecure-requests");
    expect(headers["Content-Security-Policy"]).not.toContain("unsafe-eval");
    expect(headers["X-Frame-Options"]).toBe("DENY");
    expect(headers["X-Content-Type-Options"]).toBe("nosniff");
    expect(headers["Referrer-Policy"]).toBe("strict-origin-when-cross-origin");
    expect(headers["Permissions-Policy"]).toContain("camera=()");
    expect(headers["Strict-Transport-Security"]).toContain("max-age=");
  });

  it("allows only configured analytics and monitoring origins", () => {
    const plain = buildSecurityHeaders({ isDev: false, isHttps: false })[0].value;
    expect(plain).not.toContain("plausible.io");
    expect(plain).not.toContain("sentry.io");
    const configured = buildSecurityHeaders({
      isDev: false,
      isHttps: false,
      plausibleSrc: "https://plausible.io/js/script.js",
      sentryEnabled: true,
    })[0].value;
    expect(configured).toContain("https://plausible.io");
    expect(configured).toContain("https://*.sentry.io");
  });
});
