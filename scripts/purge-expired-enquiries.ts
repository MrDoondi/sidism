import path from "node:path";
import { config as loadEnv } from "dotenv";
import { getDb } from "../src/lib/db";
import { purgeExpiredEnquiries, retentionCutoff } from "../src/lib/enquiry/retention";

loadEnv({ path: path.resolve(process.cwd(), ".env"), quiet: true });

async function main() {
  const db = getDb();
  const cutoff = retentionCutoff();
  if (!process.argv.includes("--confirm")) {
    const count = await db.enquiry.count({
      where: { status: { in: ["NEW", "IN_REVIEW"] }, createdAt: { lt: cutoff } },
    });
    console.log(`${count} unconverted enquiries are older than ${cutoff.toISOString()}. Run with --confirm to delete them.`);
  } else {
    const count = await purgeExpiredEnquiries(db);
    console.log(`Deleted ${count} unconverted enquiries older than ${cutoff.toISOString()}.`);
  }
  await db.$disconnect();
}

main().catch((error: unknown) => {
  console.error(error instanceof Error ? error.name : "UnknownError");
  process.exit(1);
});
