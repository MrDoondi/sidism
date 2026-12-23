import { getDb } from "@/lib/db";
import { createEnquiry, SUCCESS_MESSAGE } from "@/lib/enquiry/create-enquiry";
import { hashIp } from "@/lib/enquiry/fingerprint";
import { BodyTooLargeError, clientIp, isSameOrigin, jsonResponse, readLimitedJson } from "@/lib/enquiry/http";
import { errorCode, getMailer } from "@/lib/enquiry/notify";
import { consumeRateLimit } from "@/lib/enquiry/rate-limit";
import { enquiryRequestSchema, toFieldErrors } from "@/lib/enquiry/schema";

export async function POST(request: Request): Promise<Response> {
  if (!isSameOrigin(request)) {
    return jsonResponse({ message: "This request could not be accepted." }, 403);
  }
  const contentType = request.headers.get("content-type") ?? "";
  if (!contentType.toLowerCase().startsWith("application/json")) {
    return jsonResponse({ message: "Send the enquiry as JSON." }, 415);
  }

  let body: unknown;
  try {
    body = await readLimitedJson(request);
  } catch (error) {
    if (error instanceof BodyTooLargeError) {
      return jsonResponse({ message: "Your enquiry is too long. Please shorten it and try again." }, 413);
    }
    return jsonResponse({ message: "The enquiry could not be read. Please try again." }, 400);
  }

  const parsed = enquiryRequestSchema.safeParse(body);
  if (!parsed.success) {
    return jsonResponse({ message: "Please check the highlighted fields.", fieldErrors: toFieldErrors(parsed.error) }, 400);
  }

  try {
    const pepper = process.env.IP_HASH_PEPPER;
    if (!pepper || pepper.length < 16) throw new Error("PepperMissing");
    const db = getDb();
    const ipHash = hashIp(clientIp(request), pepper);

    if (!(await consumeRateLimit(db, ipHash))) {
      return jsonResponse(
        { message: "Too many enquiries have been sent from your connection. Please wait a few minutes and try again." },
        429,
        { "Retry-After": "900" },
      );
    }

    const result = await createEnquiry({ db, mailer: getMailer() }, parsed.data, ipHash);
    switch (result.kind) {
      case "created":
      case "discarded":
        return jsonResponse({ reference: result.reference, message: SUCCESS_MESSAGE }, 201);
      case "duplicate":
        return jsonResponse(
          { reference: result.reference, message: "We have already received this enquiry.", duplicate: true },
          409,
        );
      default: {
        const unreachable: never = result;
        throw new Error(`Unexpected enquiry result: ${JSON.stringify(unreachable)}`);
      }
    }
  } catch (error) {
    console.error(JSON.stringify({ event: "enquiry.submit_failed", error: errorCode(error) }));
    return jsonResponse(
      { message: "We could not save your enquiry right now. Please try again in a moment." },
      500,
    );
  }
}

export function GET(): Response {
  return jsonResponse({ message: "Method not allowed." }, 405, { Allow: "POST" });
}
