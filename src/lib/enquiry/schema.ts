import { z } from "zod";

export const SERVICE_CATEGORIES = ["TECHNOLOGY", "AI_AUTOMATION", "DIGITAL", "UNSURE"] as const;
export type ServiceCategoryValue = (typeof SERVICE_CATEGORIES)[number];

export const ENQUIRY_LIMITS = {
  fullName: 120,
  businessEmail: 254,
  projectDescription: 4000,
  companyName: 160,
  country: 80,
  phone: 32,
} as const;

const optionalText = (max: number, label: string) =>
  z
    .string()
    .trim()
    .max(max, `${label} must be ${max} characters or fewer.`)
    .optional()
    .transform((value) => (value ? value : undefined));

export const enquiryFieldsSchema = z.strictObject({
  fullName: z
    .string({ error: "Enter your full name." })
    .trim()
    .min(2, "Enter your full name.")
    .max(ENQUIRY_LIMITS.fullName, `Full name must be ${ENQUIRY_LIMITS.fullName} characters or fewer.`),
  businessEmail: z
    .string({ error: "Enter your business email address." })
    .trim()
    .toLowerCase()
    .min(1, "Enter your business email address.")
    .max(ENQUIRY_LIMITS.businessEmail, `Email address must be ${ENQUIRY_LIMITS.businessEmail} characters or fewer.`)
    .pipe(z.email("Enter a valid email address.")),
  projectDescription: z
    .string({ error: "Describe your project." })
    .trim()
    .min(20, "Describe your project in at least 20 characters.")
    .max(
      ENQUIRY_LIMITS.projectDescription,
      `Project description must be ${ENQUIRY_LIMITS.projectDescription} characters or fewer.`,
    ),
  companyName: optionalText(ENQUIRY_LIMITS.companyName, "Company name"),
  country: optionalText(ENQUIRY_LIMITS.country, "Country"),
  phone: z
    .string()
    .trim()
    .max(ENQUIRY_LIMITS.phone, `Phone number must be ${ENQUIRY_LIMITS.phone} characters or fewer.`)
    .optional()
    .transform((value) => (value ? value : undefined))
    .refine((value) => value === undefined || /^\+?[0-9 ()\-.]{6,32}$/.test(value), "Enter a valid phone number."),
  serviceCategory: z
    .union([z.enum(SERVICE_CATEGORIES), z.literal("")])
    .optional()
    .transform((value) => (value ? value : undefined)),
  privacyConsent: z.literal(true, { error: "Please agree to the Privacy Policy to continue." }),
});

export const enquiryRequestSchema = enquiryFieldsSchema.extend({
  website: z.string().max(200).optional().default(""),
  formStartedAt: z.number().int().positive({ error: "The form could not be submitted. Please reload the page." }),
});

export type EnquiryFields = z.output<typeof enquiryFieldsSchema>;
export type EnquiryRequest = z.output<typeof enquiryRequestSchema>;

export type EnquiryFieldErrors = Partial<Record<keyof EnquiryFields | "form", string>>;

export function toFieldErrors(error: z.ZodError): EnquiryFieldErrors {
  const errors: EnquiryFieldErrors = {};
  for (const issue of error.issues) {
    const key = typeof issue.path[0] === "string" ? (issue.path[0] as keyof EnquiryFields) : "form";
    if (!errors[key]) errors[key] = issue.message;
  }
  return errors;
}
