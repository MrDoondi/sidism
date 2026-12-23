import { expect, test, type Page } from "@playwright/test";
import { e2eDb } from "./db";

const referencePattern = /SID-\d{8}-[0-9A-HJKMNP-TV-Z]{4}/;

async function fillValidEnquiry(page: Page, email: string) {
  await page.getByLabel("Full name").fill("Asha Rao");
  await page.getByLabel("Business email").fill(email);
  await page.getByLabel("Company name (optional)").fill("Rao Traders");
  await page.getByLabel("Country (optional)").fill("India");
  await page.getByLabel("Phone or WhatsApp number (optional)").fill("+91 98765 43210");
  await page.getByLabel("Service category (optional)").selectOption("AI_AUTOMATION");
  await page.getByLabel("Project description").fill(`We need help automating our weekly reporting process for ${email}.`);
  await page.getByRole("checkbox", { name: /Privacy Policy/ }).check();
  await page.waitForTimeout(2200);
}

test.beforeEach(async () => {
  const db = e2eDb();
  await db.rateLimitBucket.deleteMany();
  await db.$disconnect();
});

test("shows inline errors and sends nothing when required fields are empty", async ({ page }) => {
  let requests = 0;
  page.on("request", (request) => {
    if (request.url().endsWith("/api/enquiries") && request.method() === "POST") requests += 1;
  });
  await page.goto("/contact");
  await page.getByRole("button", { name: "Send enquiry" }).click();
  await expect(page.locator("#fullName-error")).toBeVisible();
  await expect(page.locator("#businessEmail-error")).toBeVisible();
  await expect(page.locator("#projectDescription-error")).toBeVisible();
  await expect(page.locator("#privacyConsent-error")).toBeVisible();
  await expect(page.getByTestId("enquiry-confirmation")).toHaveCount(0);
  expect(requests).toBe(0);
});

test("submits an enquiry and stores it", async ({ page }, testInfo) => {
  const email = `e2e-${testInfo.project.name}-${Date.now()}@example.com`;
  await page.goto("/contact");
  await fillValidEnquiry(page, email);
  await page.getByRole("button", { name: "Send enquiry" }).click();

  const confirmation = page.getByTestId("enquiry-confirmation");
  await expect(confirmation).toContainText("Thank you. Your enquiry has been received.");
  const text = await confirmation.innerText();
  const reference = text.match(referencePattern)?.[0];
  expect(reference).toBeTruthy();
  expect(text).not.toMatch(/within \d+|business days|hours/i);

  const db = e2eDb();
  const stored = await db.enquiry.findUnique({ where: { reference } });
  await db.$disconnect();
  expect(stored?.businessEmail).toBe(email);
  expect(stored?.serviceCategory).toBe("AI_AUTOMATION");
  expect(stored?.privacyConsent).toBe(true);
});

test("can be completed with the keyboard and preselects a service", async ({ page }, testInfo) => {
  const email = `keyboard-${testInfo.project.name}-${Date.now()}@example.com`;
  await page.goto("/contact?service=DIGITAL");
  await expect(page.getByLabel("Service category (optional)")).toHaveValue("DIGITAL");

  await page.getByLabel("Full name").focus();
  await page.keyboard.type("Ravi Menon");
  await page.keyboard.press("Tab");
  await expect(page.getByLabel("Business email")).toBeFocused();
  await page.keyboard.type(email);
  await page.getByLabel("Project description").focus();
  await page.keyboard.type("We would like to improve our business website and enquiry process.");
  await page.getByRole("checkbox", { name: /Privacy Policy/ }).focus();
  await page.keyboard.press("Space");
  await page.waitForTimeout(2200);
  await page.getByRole("button", { name: "Send enquiry" }).focus();
  await page.keyboard.press("Enter");
  await expect(page.getByTestId("enquiry-confirmation")).toContainText(referencePattern);
});

test("keeps entered values when the server cannot save the enquiry", async ({ page }) => {
  await page.route("**/api/enquiries", (route) =>
    route.fulfill({
      status: 500,
      contentType: "application/json",
      body: JSON.stringify({ message: "We could not save your enquiry right now. Please try again in a moment." }),
    }),
  );
  await page.goto("/contact");
  await fillValidEnquiry(page, `failure-${Date.now()}@example.com`);
  await page.getByRole("button", { name: "Send enquiry" }).click();
  await expect(page.getByTestId("enquiry-error")).toContainText("We could not save your enquiry right now.");
  await expect(page.getByLabel("Full name")).toHaveValue("Asha Rao");
  await expect(page.getByRole("button", { name: "Send enquiry" })).toBeEnabled();
});

test("shows a wait message when rate limited", async ({ page }) => {
  await page.route("**/api/enquiries", (route) =>
    route.fulfill({
      status: 429,
      contentType: "application/json",
      body: JSON.stringify({ message: "Too many enquiries have been sent from your connection. Please wait a few minutes and try again." }),
    }),
  );
  await page.goto("/contact");
  await fillValidEnquiry(page, `limited-${Date.now()}@example.com`);
  await page.getByRole("button", { name: "Send enquiry" }).click();
  await expect(page.getByTestId("enquiry-error")).toContainText("Too many enquiries");
});
