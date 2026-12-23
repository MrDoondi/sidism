import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";
import { e2eDb } from "./db";

const launchRoutes = ["/", "/about", "/solutions", "/how-we-work", "/contact", "/privacy-policy", "/terms-of-service"];

for (const route of launchRoutes) {
  test(`${route} has no serious accessibility violations`, async ({ page }) => {
    await page.goto(route);
    const results = await new AxeBuilder({ page }).withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa"]).analyze();
    const serious = results.violations.filter((violation) => violation.impact === "serious" || violation.impact === "critical");
    expect(serious.map((violation) => `${violation.id}: ${violation.nodes.map((node) => node.target.join(" ")).join(", ")}`)).toEqual([]);
  });

  test(`${route} exposes unique metadata and security headers`, async ({ page }) => {
    const response = await page.goto(route);
    expect(response?.status()).toBe(200);
    const headers = response?.headers() ?? {};
    expect(headers["content-security-policy"]).toContain("default-src 'self'");
    expect(headers["x-frame-options"]).toBe("DENY");
    expect(headers["x-content-type-options"]).toBe("nosniff");
    expect(headers["referrer-policy"]).toBe("strict-origin-when-cross-origin");
    expect(headers["permissions-policy"]).toContain("camera=()");
    expect(headers["x-powered-by"]).toBeUndefined();

    const canonical = route === "/" ? /^http:\/\/localhost:3100\/?$/ : new RegExp(`^http://localhost:3100${route}$`);
    await expect(page.locator('link[rel="canonical"]')).toHaveAttribute("href", canonical);
    await expect(page.locator('meta[name="description"]')).toHaveAttribute("content", /.{40,}/);
    await expect(page.locator('meta[property="og:title"]')).toHaveCount(1);
    await expect(page.locator('meta[property="og:image"]')).toHaveCount(1);
    await expect(page.locator('meta[name="twitter:card"]')).toHaveAttribute("content", "summary_large_image");
  });
}

test("every internal link on every launch page resolves", async ({ page, request }, testInfo) => {
  test.skip(testInfo.project.name !== "desktop", "Checked once on desktop");
  const seen = new Set<string>();
  for (const route of launchRoutes) {
    await page.goto(route);
    const hrefs = await page.$$eval("a[href]", (anchors) => anchors.map((anchor) => (anchor as HTMLAnchorElement).href));
    for (const href of hrefs) {
      const url = new URL(href);
      if (url.origin !== new URL(page.url()).origin) continue;
      const target = `${url.pathname}${url.search}`;
      if (seen.has(target)) continue;
      seen.add(target);
      const response = await request.get(target);
      expect(response.status(), `${route} links to ${target}`).toBe(200);
    }
  }
  expect(seen.size).toBeGreaterThanOrEqual(launchRoutes.length);
});

test("unknown pages return a helpful 404", async ({ page }) => {
  const response = await page.goto("/this-page-does-not-exist");
  expect(response?.status()).toBe(404);
  await expect(page.getByRole("heading", { level: 1, name: "We could not find that page" })).toBeVisible();
});

test("sitemap, robots and health endpoints respond", async ({ request }, testInfo) => {
  test.skip(testInfo.project.name !== "desktop", "Checked once on desktop");
  const sitemap = await request.get("/sitemap.xml");
  expect(sitemap.status()).toBe(200);
  const xml = await sitemap.text();
  for (const route of launchRoutes) {
    expect(xml).toContain(route === "/" ? "<loc>http://localhost:3100/</loc>" : `<loc>http://localhost:3100${route}</loc>`);
  }
  const robots = await request.get("/robots.txt");
  expect(await robots.text()).toContain("Sitemap: http://localhost:3100/sitemap.xml");

  const health = await request.get("/api/health");
  expect(health.status()).toBe(200);
  expect(await health.json()).toEqual({ ok: true });
  expect(health.headers()["x-frame-options"]).toBe("DENY");

  const read = await request.get("/api/enquiries");
  expect(read.status()).toBe(405);

  const retry = await request.post("/api/internal/enquiries/retry-notifications");
  expect(retry.status()).toBe(401);
});

test("the enquiry pipeline stores an enquiry end to end", async ({ page, request }, testInfo) => {
  test.skip(testInfo.project.name !== "desktop", "Covered on desktop");
  const db = e2eDb();
  await db.rateLimitBucket.deleteMany();
  const email = `gate-${Date.now()}@example.com`;
  await page.goto("/contact");
  await page.getByLabel("Full name").fill("Gate Tester");
  await page.getByLabel("Business email").fill(email);
  await page.getByLabel("Project description").fill("We want to discuss a new internal workflow tool for our team.");
  await page.getByRole("checkbox", { name: /Privacy Policy/ }).check();
  await page.waitForTimeout(2200);
  await page.getByRole("button", { name: "Send enquiry" }).click();
  const confirmation = page.getByTestId("enquiry-confirmation");
  await expect(confirmation).toContainText(/SID-\d{8}-[0-9A-HJKMNP-TV-Z]{4}/);
  const reference = (await confirmation.innerText()).match(/SID-\d{8}-[0-9A-HJKMNP-TV-Z]{4}/)?.[0] ?? "";
  const stored = await db.enquiry.findUnique({ where: { reference } });
  expect(stored?.businessEmail).toBe(email);
  expect(stored?.notifyStatus).toBe("SENT");
  await db.$disconnect();

  const invalid = await request.post("/api/enquiries", { data: { fullName: "" } });
  expect(invalid.status()).toBe(400);
});

test("client bundles do not contain server secrets", async ({ request }, testInfo) => {
  test.skip(testInfo.project.name !== "desktop", "Checked once on desktop");
  const html = await (await request.get("/contact")).text();
  const scripts = [...html.matchAll(/src="(\/_next\/static\/[^"]+\.js)"/g)].map((match) => match[1]);
  expect(scripts.length).toBeGreaterThan(0);
  for (const src of scripts) {
    const body = await (await request.get(src)).text();
    expect(body).not.toContain("CRON_SECRET");
    expect(body).not.toContain("IP_HASH_PEPPER");
    expect(body).not.toContain("RESEND_API_KEY");
    expect(body).not.toContain("e2e-test-cron-secret");
    expect(body).not.toContain("sidism_local");
  }
});
