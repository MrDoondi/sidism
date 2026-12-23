import { execSync } from "node:child_process";
import path from "node:path";
import { config as loadEnv } from "dotenv";

export default function globalSetup() {
  loadEnv({ path: path.resolve(process.cwd(), ".env"), quiet: true });
  const url =
    process.env.E2E_DATABASE_URL ??
    "postgresql://sidism:sidism_local@127.0.0.1:54329/sidism_e2e?schema=public";
  execSync("npx prisma migrate deploy", {
    cwd: path.resolve(process.cwd()),
    env: { ...process.env, DATABASE_URL: url },
    stdio: "pipe",
  });
}
