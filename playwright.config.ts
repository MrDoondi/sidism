import path from "node:path";
import { defineConfig, devices } from "@playwright/test";
import { config as loadEnv } from "dotenv";

loadEnv({ path: path.resolve(process.cwd(), ".env"), quiet: true });

const port = Number(process.env.E2E_PORT ?? 3100);
const baseURL = `http://localhost:${port}`;
export const e2eDatabaseUrl =
  process.env.E2E_DATABASE_URL ??
  "postgresql://sidism:sidism_local@127.0.0.1:54329/sidism_e2e?schema=public";

export default defineConfig({
  testDir: "./e2e",
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 1 : 0,
  reporter: [["list"]],
  globalSetup: "./e2e/global-setup.ts",
  use: {
    baseURL,
    trace: "retain-on-failure",
  },
  projects: [
    { name: "desktop", use: { ...devices["Desktop Chrome"], viewport: { width: 1280, height: 800 } } },
    { name: "mobile", use: { ...devices["Pixel 7"], viewport: { width: 375, height: 740 } } },
  ],
  webServer: {
    command: `npx next start -p ${port}`,
    url: baseURL,
    reuseExistingServer: false,
    timeout: 120000,
    env: {
      DATABASE_URL: e2eDatabaseUrl,
      MAILER_DRIVER: "log",
      IP_HASH_PEPPER: "e2e-test-pepper-0123456789abcdef0123",
      CRON_SECRET: "e2e-test-cron-secret-0123456789abcdef",
      CONTACT_NOTIFY_EMAIL: "enquiries@sidism.test",
      PRIVACY_CONTACT_EMAIL: "privacy@sidism.test",
      RESEND_API_KEY: "",
      EMAIL_FROM: "",
      EMAIL_CUSTOMER_CONFIRMATION: "false",
      NEXT_PUBLIC_SITE_URL: baseURL,
      FORCE_COLOR: "0",
      NO_COLOR: "",
    },
  },
});
