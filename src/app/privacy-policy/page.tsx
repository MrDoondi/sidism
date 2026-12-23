import { LegalDocument } from "@/components/layout/LegalDocument";
import { privacyPolicy } from "@/content/legal";
import { pages } from "@/content/site";
import { pageMetadata } from "@/lib/metadata";
import { getPrivacyContactEmail } from "@/lib/site-config";

export const metadata = pageMetadata(pages.privacy);

export default function PrivacyPolicyPage() {
  return <LegalDocument title={pages.privacy.heading} document={privacyPolicy(getPrivacyContactEmail())} />;
}
