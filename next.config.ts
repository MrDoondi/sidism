import { withSentryConfig } from "@sentry/nextjs/config";
import type { NextConfig } from "next";
import { buildSecurityHeaders } from "./src/lib/security/headers";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";

const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
  poweredByHeader: false,
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
  async headers() {
    return [
      {
        source: "/(.*)",
        headers: buildSecurityHeaders({
          isDev: process.env.NODE_ENV === "development",
          isHttps: siteUrl.startsWith("https://"),
          plausibleSrc: process.env.NEXT_PUBLIC_PLAUSIBLE_DOMAIN
            ? process.env.NEXT_PUBLIC_PLAUSIBLE_SRC || "https://plausible.io/js/script.js"
            : undefined,
          sentryEnabled: Boolean(process.env.NEXT_PUBLIC_SENTRY_DSN),
        }),
      },
    ];
  },
};

export default withSentryConfig(nextConfig, {
  silent: true,
  telemetry: false,
  sourcemaps: { disable: !process.env.SENTRY_AUTH_TOKEN },
});
