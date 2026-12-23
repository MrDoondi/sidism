"use client";

import Link from "next/link";
import { useEffect, useRef, useState, useSyncExternalStore, type FormEvent, type ReactNode } from "react";
import { services } from "@/content/services";
import {
  ENQUIRY_LIMITS,
  enquiryFieldsSchema,
  SERVICE_CATEGORIES,
  toFieldErrors,
  type EnquiryFieldErrors,
  type ServiceCategoryValue,
} from "@/lib/enquiry/schema";

type FormValues = {
  fullName: string;
  businessEmail: string;
  companyName: string;
  country: string;
  phone: string;
  serviceCategory: ServiceCategoryValue | "";
  projectDescription: string;
  privacyConsent: boolean;
  website: string;
};

type FormState =
  | { status: "idle" }
  | { status: "submitting" }
  | { status: "success"; reference: string }
  | { status: "duplicate"; reference: string }
  | { status: "error"; message: string }
  | { status: "rateLimited"; message: string };

const emptyValues: FormValues = {
  fullName: "",
  businessEmail: "",
  companyName: "",
  country: "",
  phone: "",
  serviceCategory: "",
  projectDescription: "",
  privacyConsent: false,
  website: "",
};

const serviceLabels: Record<ServiceCategoryValue, string> = {
  TECHNOLOGY: services[0].title,
  AI_AUTOMATION: services[1].title,
  DIGITAL: services[2].title,
  UNSURE: "Not sure yet",
};

const inputClass =
  "mt-2 block w-full rounded-[2px] border border-foreground/20 bg-surface px-4 py-3 text-base text-foreground transition-colors duration-200 focus:border-brand focus:outline-none focus:ring-2 focus:ring-brand-soft aria-[invalid=true]:border-red-600";

function isServiceCategory(value: string | null): value is ServiceCategoryValue {
  return value !== null && (SERVICE_CATEGORIES as readonly string[]).includes(value);
}

const subscribeToLocation = () => () => undefined;

function requestedService(): FormValues["serviceCategory"] {
  const requested = new URLSearchParams(window.location.search).get("service");
  return isServiceCategory(requested) ? requested : "";
}

const noService = (): FormValues["serviceCategory"] => "";

export function ContactForm() {
  const [values, setValues] = useState<FormValues>(emptyValues);
  const [serviceTouched, setServiceTouched] = useState(false);
  const [fieldErrors, setFieldErrors] = useState<EnquiryFieldErrors>({});
  const [state, setState] = useState<FormState>({ status: "idle" });
  const startedAt = useRef<number>(0);
  const formRef = useRef<HTMLFormElement>(null);
  const statusRef = useRef<HTMLDivElement>(null);
  const preselectedService = useSyncExternalStore(subscribeToLocation, requestedService, noService);
  const serviceCategory = serviceTouched ? values.serviceCategory : preselectedService;

  useEffect(() => {
    startedAt.current = Date.now();
  }, []);

  useEffect(() => {
    if (state.status === "success" || state.status === "duplicate" || state.status === "error" || state.status === "rateLimited") {
      statusRef.current?.focus();
    }
  }, [state.status]);

  function update<K extends keyof FormValues>(key: K, value: FormValues[K]) {
    setValues((current) => ({ ...current, [key]: value }));
    setFieldErrors((current) => {
      if (!current[key as keyof EnquiryFieldErrors]) return current;
      const next = { ...current };
      delete next[key as keyof EnquiryFieldErrors];
      return next;
    });
  }

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (state.status === "submitting") return;

    const payload = { ...values, serviceCategory, formStartedAt: startedAt.current || Date.now() };
    const parsed = enquiryFieldsSchema.safeParse({
      fullName: values.fullName,
      businessEmail: values.businessEmail,
      companyName: values.companyName,
      country: values.country,
      phone: values.phone,
      serviceCategory,
      projectDescription: values.projectDescription,
      privacyConsent: values.privacyConsent,
    });
    if (!parsed.success) {
      const errors = toFieldErrors(parsed.error);
      setFieldErrors(errors);
      setState({ status: "idle" });
      const firstInvalid = Object.keys(errors)[0];
      if (firstInvalid) formRef.current?.querySelector<HTMLElement>(`[name="${firstInvalid}"]`)?.focus();
      return;
    }

    setFieldErrors({});
    setState({ status: "submitting" });
    try {
      const response = await fetch("/api/enquiries", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify(payload),
      });
      const body = (await response.json().catch(() => ({}))) as {
        reference?: string;
        message?: string;
        fieldErrors?: EnquiryFieldErrors;
      };

      if (response.status === 201 && body.reference) {
        setState({ status: "success", reference: body.reference });
        return;
      }
      if (response.status === 409 && body.reference) {
        setState({ status: "duplicate", reference: body.reference });
        return;
      }
      if (response.status === 429) {
        setState({
          status: "rateLimited",
          message: body.message ?? "Too many enquiries have been sent. Please wait a few minutes and try again.",
        });
        return;
      }
      if (response.status === 400 && body.fieldErrors) {
        setFieldErrors(body.fieldErrors);
        setState({ status: "error", message: body.message ?? "Please check the highlighted fields." });
        return;
      }
      setState({
        status: "error",
        message: body.message ?? "We could not send your enquiry. Please try again in a moment.",
      });
    } catch {
      setState({
        status: "error",
        message: "We could not reach the server. Check your connection and try again.",
      });
    }
  }

  if (state.status === "success" || state.status === "duplicate") {
    return (
      <div
        ref={statusRef}
        tabIndex={-1}
        role="status"
        aria-live="polite"
        className="border-l-2 border-accent bg-surface p-6 sm:p-8"
        data-testid="enquiry-confirmation"
      >
        <h2 className="font-display text-3xl font-medium tracking-[-0.02em] text-foreground">
          {state.status === "success" ? "Thank you. Your enquiry has been received." : "We have already received this enquiry."}
        </h2>
        <p className="mt-3 text-lg leading-relaxed text-muted">
          Your enquiry reference is <strong className="text-foreground">{state.reference}</strong>
          {". We will review your enquiry and get in touch."}
        </p>
        <button
          type="button"
          className="mt-6 inline-flex min-h-12 items-center rounded-[2px] border border-brand px-6 py-3 font-medium text-brand hover:bg-background"
          onClick={() => {
            setValues(emptyValues);
            setServiceTouched(true);
            startedAt.current = Date.now();
            setState({ status: "idle" });
          }}
        >
          Send another enquiry
        </button>
      </div>
    );
  }

  const submitting = state.status === "submitting";

  return (
    <form ref={formRef} onSubmit={onSubmit} noValidate className="space-y-6" aria-describedby="enquiry-required-note">
      <p id="enquiry-required-note" className="text-sm text-muted">
        Fields marked <span aria-hidden="true">*</span>
        <span className="sr-only">with an asterisk</span> are required.
      </p>

      {state.status === "error" || state.status === "rateLimited" ? (
        <div
          ref={statusRef}
          tabIndex={-1}
          role="alert"
          className="rounded-[2px] border border-red-300 bg-red-50 px-4 py-3 text-red-800"
          data-testid="enquiry-error"
        >
          {state.message}
        </div>
      ) : null}

      <div className="grid gap-6 sm:grid-cols-2">
        <Field label="Full name" name="fullName" required error={fieldErrors.fullName}>
          <input
            id="fullName"
            name="fullName"
            autoComplete="name"
            required
            maxLength={ENQUIRY_LIMITS.fullName}
            value={values.fullName}
            onChange={(event) => update("fullName", event.target.value)}
            aria-invalid={Boolean(fieldErrors.fullName)}
            aria-describedby={fieldErrors.fullName ? "fullName-error" : undefined}
            className={inputClass}
          />
        </Field>
        <Field label="Business email" name="businessEmail" required error={fieldErrors.businessEmail}>
          <input
            id="businessEmail"
            name="businessEmail"
            type="email"
            autoComplete="email"
            required
            maxLength={ENQUIRY_LIMITS.businessEmail}
            value={values.businessEmail}
            onChange={(event) => update("businessEmail", event.target.value)}
            aria-invalid={Boolean(fieldErrors.businessEmail)}
            aria-describedby={fieldErrors.businessEmail ? "businessEmail-error" : undefined}
            className={inputClass}
          />
        </Field>
        <Field label="Company name" name="companyName" error={fieldErrors.companyName}>
          <input
            id="companyName"
            name="companyName"
            autoComplete="organization"
            maxLength={ENQUIRY_LIMITS.companyName}
            value={values.companyName}
            onChange={(event) => update("companyName", event.target.value)}
            aria-invalid={Boolean(fieldErrors.companyName)}
            aria-describedby={fieldErrors.companyName ? "companyName-error" : undefined}
            className={inputClass}
          />
        </Field>
        <Field label="Country" name="country" error={fieldErrors.country}>
          <input
            id="country"
            name="country"
            autoComplete="country-name"
            maxLength={ENQUIRY_LIMITS.country}
            value={values.country}
            onChange={(event) => update("country", event.target.value)}
            aria-invalid={Boolean(fieldErrors.country)}
            aria-describedby={fieldErrors.country ? "country-error" : undefined}
            className={inputClass}
          />
        </Field>
        <Field label="Phone or WhatsApp number" name="phone" error={fieldErrors.phone}>
          <input
            id="phone"
            name="phone"
            type="tel"
            autoComplete="tel"
            maxLength={ENQUIRY_LIMITS.phone}
            value={values.phone}
            onChange={(event) => update("phone", event.target.value)}
            aria-invalid={Boolean(fieldErrors.phone)}
            aria-describedby={fieldErrors.phone ? "phone-error" : undefined}
            className={inputClass}
          />
        </Field>
        <Field label="Service category" name="serviceCategory" error={fieldErrors.serviceCategory}>
          <select
            id="serviceCategory"
            name="serviceCategory"
            value={serviceCategory}
            onChange={(event) => {
              setServiceTouched(true);
              update("serviceCategory", event.target.value as FormValues["serviceCategory"]);
            }}
            aria-invalid={Boolean(fieldErrors.serviceCategory)}
            aria-describedby={fieldErrors.serviceCategory ? "serviceCategory-error" : undefined}
            className={inputClass}
          >
            <option value="">Choose a service category</option>
            {SERVICE_CATEGORIES.map((category) => (
              <option key={category} value={category}>
                {serviceLabels[category]}
              </option>
            ))}
          </select>
        </Field>
      </div>

      <Field label="Project description" name="projectDescription" required error={fieldErrors.projectDescription}>
        <textarea
          id="projectDescription"
          name="projectDescription"
          required
          rows={6}
          maxLength={ENQUIRY_LIMITS.projectDescription}
          value={values.projectDescription}
          onChange={(event) => update("projectDescription", event.target.value)}
          aria-invalid={Boolean(fieldErrors.projectDescription)}
          aria-describedby={fieldErrors.projectDescription ? "projectDescription-error" : "projectDescription-hint"}
          className={inputClass}
        />
        <span id="projectDescription-hint" className="mt-2 block text-sm text-muted">
          Describe the challenge, who it affects and any constraints we should know about.
        </span>
      </Field>

      <div className="honeypot" aria-hidden="true" inert>
        <label htmlFor="website">Website</label>
        <input
          id="website"
          name="website"
          tabIndex={-1}
          autoComplete="off"
          value={values.website}
          onChange={(event) => update("website", event.target.value)}
        />
      </div>

      <div>
        <div className="flex items-start gap-3">
          <input
            id="privacyConsent"
            name="privacyConsent"
            type="checkbox"
            required
            checked={values.privacyConsent}
            onChange={(event) => update("privacyConsent", event.target.checked)}
            aria-invalid={Boolean(fieldErrors.privacyConsent)}
            aria-describedby={fieldErrors.privacyConsent ? "privacyConsent-error" : undefined}
            className="mt-1 h-5 w-5 rounded-[2px] border-line accent-brand"
          />
          <label htmlFor="privacyConsent" className="text-base text-foreground">
            I agree to the{" "}
            <Link href="/privacy-policy" className="font-medium text-brand underline underline-offset-2">
              Privacy Policy
            </Link>{" "}
            and consent to SIDISM using these details to respond to my enquiry. <span aria-hidden="true">*</span>
          </label>
        </div>
        {fieldErrors.privacyConsent ? (
          <p id="privacyConsent-error" className="mt-2 text-sm font-medium text-red-700">
            {fieldErrors.privacyConsent}
          </p>
        ) : null}
      </div>

      <button
        type="submit"
        disabled={submitting}
        className="inline-flex min-h-12 w-full items-center justify-center rounded-[2px] bg-brand px-6 py-3 text-base font-medium text-white transition-colors duration-200 hover:bg-[#18368f] disabled:cursor-not-allowed disabled:opacity-70 sm:w-auto"
      >
        {submitting ? "Sending…" : "Send enquiry"}
      </button>
    </form>
  );
}

function Field({
  label,
  name,
  required = false,
  error,
  children,
}: {
  label: string;
  name: string;
  required?: boolean;
  error?: string;
  children: ReactNode;
}) {
  return (
    <div>
      <label htmlFor={name} className="block text-sm font-semibold text-foreground">
        {label}
        {required ? (
          <span aria-hidden="true" className="text-red-700">
            {" "}
            *
          </span>
        ) : (
          <span className="font-normal text-muted"> (optional)</span>
        )}
      </label>
      {children}
      {error ? (
        <p id={`${name}-error`} className="mt-2 text-sm font-medium text-red-700">
          {error}
        </p>
      ) : null}
    </div>
  );
}
