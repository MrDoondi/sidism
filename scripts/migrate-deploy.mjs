import { spawnSync } from "node:child_process";
import { config } from "dotenv";

config({ quiet: true });

const env = { ...process.env };
const direct = env.DATABASE_URL_UNPOOLED?.trim();
if (direct) env.DATABASE_URL = direct;

const result = spawnSync("npx", ["prisma", "migrate", "deploy", ...process.argv.slice(2)], {
  stdio: "inherit",
  env,
  shell: process.platform === "win32",
});

process.exit(result.status ?? 1);
