import path from "node:path";
import { config as loadEnv } from "dotenv";
import { defineConfig } from "vitest/config";

loadEnv({ path: path.resolve(import.meta.dirname, ".env"), quiet: true });

const testDatabaseUrl =
  process.env.TEST_DATABASE_URL ??
  "postgresql://sidism:sidism_local@127.0.0.1:54329/sidism_test?schema=public";

const alias = { "@": path.resolve(import.meta.dirname, "src") };

export default defineConfig({
  test: {
    projects: [
      {
        resolve: { alias },
        test: {
          name: "unit",
          environment: "node",
          include: ["tests/unit/**/*.test.ts"],
        },
      },
      {
        resolve: { alias },
        test: {
          name: "integration",
          environment: "node",
          include: ["tests/integration/**/*.test.ts"],
          globalSetup: ["tests/integration/global-setup.ts"],
          fileParallelism: false,
          testTimeout: 30000,
          hookTimeout: 60000,
          env: {
            DATABASE_URL: testDatabaseUrl,
            MAILER_DRIVER: "memory",
            IP_HASH_PEPPER: "integration-test-pepper-0123456789abcdef",
            CRON_SECRET: "integration-test-cron-secret-0123456789",
            CONTACT_NOTIFY_EMAIL: "enquiries@sidism.test",
            PRIVACY_CONTACT_EMAIL: "privacy@sidism.test",
            RESEND_API_KEY: "",
            EMAIL_FROM: "",
            EMAIL_CUSTOMER_CONFIRMATION: "false",
            NEXT_PUBLIC_SITE_URL: "http://localhost:3000",
          },
        },
      },
    ],
  },
});
