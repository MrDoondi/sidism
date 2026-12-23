import path from "node:path";
import { PrismaClient } from "@prisma/client";
import { config as loadEnv } from "dotenv";

loadEnv({ path: path.resolve(process.cwd(), ".env"), quiet: true });

export const e2eDatabaseUrl =
  process.env.E2E_DATABASE_URL ??
  "postgresql://sidism:sidism_local@127.0.0.1:54329/sidism_e2e?schema=public";

export function e2eDb(): PrismaClient {
  return new PrismaClient({ datasources: { db: { url: e2eDatabaseUrl } }, log: [] });
}
