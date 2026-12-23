import { Resend } from "resend";
import type { Enquiry } from "@prisma/client";

export interface OutgoingEmail {
  to: string;
  subject: string;
  text: string;
}

export interface Mailer {
  send(email: OutgoingEmail): Promise<void>;
}

export class MemoryMailer implements Mailer {
  readonly sent: OutgoingEmail[] = [];
  failNext = 0;

  async send(email: OutgoingEmail): Promise<void> {
    if (this.failNext > 0) {
      this.failNext -= 1;
      throw new MailerError("MemoryMailerFailure");
    }
    this.sent.push(email);
  }

  reset(): void {
    this.sent.length = 0;
    this.failNext = 0;
  }
}

export class MailerError extends Error {
  constructor(code: string) {
    super(code);
    this.name = code;
  }
}

class LogMailer implements Mailer {
  async send(email: OutgoingEmail): Promise<void> {
    if (process.env.NODE_ENV === "production" && process.env.MAILER_DRIVER !== "log") {
      throw new MailerError("MailerNotConfigured");
    }
    console.info(JSON.stringify({ event: "mailer.log", subject: email.subject }));
  }
}

class ResendMailer implements Mailer {
  private readonly client: Resend;
  private readonly from: string;

  constructor(apiKey: string, from: string) {
    this.client = new Resend(apiKey);
    this.from = from;
  }

  async send(email: OutgoingEmail): Promise<void> {
    const { error } = await this.client.emails.send({
      from: this.from,
      to: email.to,
      subject: email.subject,
      text: email.text,
    });
    if (error) throw new MailerError("ResendDeliveryFailed");
  }
}

class UnconfiguredMailer implements Mailer {
  async send(): Promise<void> {
    throw new MailerError("MailerNotConfigured");
  }
}

const globalMailer = globalThis as unknown as { sidismMailer?: Mailer };

export function getMailer(): Mailer {
  if (globalMailer.sidismMailer) return globalMailer.sidismMailer;
  const driver = process.env.MAILER_DRIVER?.trim().toLowerCase();
  const apiKey = process.env.RESEND_API_KEY?.trim();
  const from = process.env.EMAIL_FROM?.trim();

  let mailer: Mailer;
  if (driver === "memory") mailer = new MemoryMailer();
  else if (driver === "log") mailer = new LogMailer();
  else if (driver === "resend" || apiKey) {
    mailer = apiKey && from ? new ResendMailer(apiKey, from) : new UnconfiguredMailer();
  } else if (process.env.NODE_ENV === "production") mailer = new UnconfiguredMailer();
  else mailer = new LogMailer();

  globalMailer.sidismMailer = mailer;
  return mailer;
}

export function setMailer(mailer: Mailer | undefined): void {
  globalMailer.sidismMailer = mailer;
}

export function customerConfirmationEnabled(): boolean {
  return (
    process.env.EMAIL_CUSTOMER_CONFIRMATION === "true" &&
    Boolean(process.env.RESEND_API_KEY?.trim() || process.env.MAILER_DRIVER === "memory") &&
    Boolean(process.env.EMAIL_FROM?.trim() || process.env.MAILER_DRIVER === "memory")
  );
}

const categoryLabels: Record<string, string> = {
  TECHNOLOGY: "Technology & Software Solutions",
  AI_AUTOMATION: "AI & Workflow Automation",
  DIGITAL: "Digital Business Solutions",
  UNSURE: "Not sure yet",
};

export function businessNotification(enquiry: Enquiry): OutgoingEmail {
  const to = process.env.CONTACT_NOTIFY_EMAIL?.trim();
  if (!to) throw new MailerError("NotifyRecipientMissing");
  const lines = [
    `New enquiry ${enquiry.reference}`,
    "",
    `Name: ${enquiry.fullName}`,
    `Email: ${enquiry.businessEmail}`,
    `Company: ${enquiry.companyName ?? "Not provided"}`,
    `Country: ${enquiry.country ?? "Not provided"}`,
    `Phone or WhatsApp: ${enquiry.phone ?? "Not provided"}`,
    `Service category: ${enquiry.serviceCategory ? categoryLabels[enquiry.serviceCategory] : "Not provided"}`,
    "",
    "Project description:",
    enquiry.projectDescription,
    "",
    `Received: ${enquiry.createdAt.toISOString()}`,
  ];
  return { to, subject: `New SIDISM enquiry ${enquiry.reference}`, text: lines.join("\n") };
}

export function customerConfirmation(enquiry: Enquiry): OutgoingEmail {
  return {
    to: enquiry.businessEmail,
    subject: `We have received your enquiry ${enquiry.reference}`,
    text: [
      `Hello ${enquiry.fullName},`,
      "",
      `Thank you for contacting SIDISM. We have received your enquiry ${enquiry.reference} and will review it.`,
      "",
      "SIDISM",
    ].join("\n"),
  };
}

export function errorCode(error: unknown): string {
  if (error instanceof Error && error.name) return error.name.slice(0, 200);
  return "UnknownError";
}
