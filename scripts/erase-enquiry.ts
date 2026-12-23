import path from "node:path";
import { config as loadEnv } from "dotenv";
import { getDb } from "../src/lib/db";
import { eraseEnquiriesForEmail } from "../src/lib/enquiry/retention";

loadEnv({ path: path.resolve(process.cwd(), ".env"), quiet: true });

async function main() {
  const email = process.argv.slice(2).find((arg) => !arg.startsWith("--"));
  if (!email || !email.includes("@")) {
    console.error("Usage: npm run enquiries:erase -- person@example.com --confirm");
    process.exit(1);
  }
  const db = getDb();
  if (!process.argv.includes("--confirm")) {
    const count = await db.enquiry.count({ where: { businessEmail: email.trim().toLowerCase() } });
    console.log(`${count} enquiries match this email address. Run with --confirm to delete them.`);
  } else {
    const count = await eraseEnquiriesForEmail(db, email);
    console.log(`Deleted ${count} enquiries for this email address.`);
  }
  await db.$disconnect();
}

main().catch((error: unknown) => {
  console.error(error instanceof Error ? error.name : "UnknownError");
  process.exit(1);
});
