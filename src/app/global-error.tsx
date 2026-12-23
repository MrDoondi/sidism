"use client";

import * as Sentry from "@sentry/nextjs";
import { useEffect } from "react";

export default function GlobalError({ error }: { error: Error & { digest?: string } }) {
  useEffect(() => {
    Sentry.captureException(error);
  }, [error]);

  return (
    <html lang="en">
      <body style={{ fontFamily: "system-ui, sans-serif", margin: 0, background: "#F3F6FA", color: "#172033" }}>
        <main style={{ maxWidth: "40rem", margin: "0 auto", padding: "4rem 1.5rem" }}>
          <p style={{ color: "#1E40AF", fontSize: "0.75rem", letterSpacing: "0.18em", textTransform: "uppercase" }}>Error</p>
          <h1 style={{ fontFamily: "Georgia, serif", fontWeight: 500, fontSize: "3rem", lineHeight: 1.05, margin: "1rem 0" }}>
            Something went wrong
          </h1>
          <p style={{ color: "#525D70", fontSize: "1.125rem", lineHeight: 1.6 }}>
            This page could not be loaded. Please reload the page or try again later.
          </p>
        </main>
      </body>
    </html>
  );
}
