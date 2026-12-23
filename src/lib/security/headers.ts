export interface HeaderEntry {
  key: string;
  value: string;
}

export interface SecurityHeaderOptions {
  isDev: boolean;
  isHttps: boolean;
  plausibleSrc?: string;
  sentryEnabled?: boolean;
}

function originOf(value: string | undefined): string | null {
  if (!value) return null;
  try {
    return new URL(value).origin;
  } catch {
    return null;
  }
}

export function buildContentSecurityPolicy(options: SecurityHeaderOptions): string {
  const scriptSrc = ["'self'", "'unsafe-inline'"];
  if (options.isDev) scriptSrc.push("'unsafe-eval'");
  const connectSrc = ["'self'"];
  if (options.isDev) connectSrc.push("ws:", "wss:");

  const plausibleOrigin = originOf(options.plausibleSrc);
  if (plausibleOrigin) {
    scriptSrc.push(plausibleOrigin);
    connectSrc.push(plausibleOrigin);
  }
  if (options.sentryEnabled) {
    connectSrc.push("https://*.sentry.io", "https://*.ingest.sentry.io");
  }

  const directives = [
    "default-src 'self'",
    `script-src ${scriptSrc.join(" ")}`,
    "style-src 'self' 'unsafe-inline'",
    "img-src 'self' data: blob:",
    "font-src 'self' data:",
    `connect-src ${connectSrc.join(" ")}`,
    "object-src 'none'",
    "base-uri 'self'",
    "form-action 'self'",
    "frame-ancestors 'none'",
    "manifest-src 'self'",
  ];
  if (options.isHttps) directives.push("upgrade-insecure-requests");
  return directives.join("; ");
}

export function buildSecurityHeaders(options: SecurityHeaderOptions): HeaderEntry[] {
  const headers: HeaderEntry[] = [
    { key: "Content-Security-Policy", value: buildContentSecurityPolicy(options) },
    { key: "X-Frame-Options", value: "DENY" },
    { key: "X-Content-Type-Options", value: "nosniff" },
    { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
    {
      key: "Permissions-Policy",
      value: "camera=(), microphone=(), geolocation=(), payment=(), usb=(), interest-cohort=()",
    },
    { key: "Cross-Origin-Opener-Policy", value: "same-origin" },
  ];
  if (options.isHttps) {
    headers.push({ key: "Strict-Transport-Security", value: "max-age=63072000; includeSubDomains; preload" });
  }
  return headers;
}
