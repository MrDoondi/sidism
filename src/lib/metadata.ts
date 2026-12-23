import type { Metadata } from "next";
import type { PageMeta } from "@/content/site";
import { site } from "@/content/site";
import { absoluteUrl } from "@/lib/site-config";

export function pageMetadata(page: PageMeta): Metadata {
  const url = absoluteUrl(page.path);
  return {
    title: page.title,
    description: page.description,
    alternates: { canonical: url },
    openGraph: {
      type: "website",
      siteName: site.name,
      locale: "en_US",
      url,
      title: page.title,
      description: page.description,
      images: [{ url: absoluteUrl("/opengraph-image"), width: 1200, height: 630, alt: `${site.name} — ${site.tagline}` }],
    },
    twitter: {
      card: "summary_large_image",
      title: page.title,
      description: page.description,
      images: [absoluteUrl("/opengraph-image")],
    },
  };
}
