const DEFAULT_SITE_URL = "http://localhost:3000";
const DEFAULT_PRIVACY_EMAIL = "privacy@example.com";

export function getSiteUrl(): string {
  const raw = process.env.NEXT_PUBLIC_SITE_URL?.trim() || DEFAULT_SITE_URL;
  try {
    return new URL(raw).origin;
  } catch {
    return DEFAULT_SITE_URL;
  }
}

export function getPrivacyContactEmail(): string {
  return process.env.PRIVACY_CONTACT_EMAIL?.trim() || DEFAULT_PRIVACY_EMAIL;
}

export function absoluteUrl(path: string): string {
  const url = new URL(path, `${getSiteUrl()}/`);
  return url.pathname === "/" && !url.search ? `${url.origin}/` : url.toString();
}
