import { getDb } from "@/lib/db";
import { jsonResponse } from "@/lib/enquiry/http";
import { errorCode } from "@/lib/enquiry/notify";

export async function GET(request: Request): Promise<Response> {
  // Reading the request keeps this handler request-time so health is never prerendered.
  void request.url;
  try {
    await getDb().$queryRaw`SELECT 1`;
    return jsonResponse({ ok: true }, 200);
  } catch (error) {
    console.error(JSON.stringify({ event: "health.db_unavailable", error: errorCode(error) }));
    return jsonResponse({ ok: false }, 503);
  }
}
