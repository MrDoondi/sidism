import { LegalDocument } from "@/components/layout/LegalDocument";
import { termsOfService } from "@/content/legal";
import { pages } from "@/content/site";
import { pageMetadata } from "@/lib/metadata";
import { getPrivacyContactEmail } from "@/lib/site-config";

export const metadata = pageMetadata(pages.terms);

export default function TermsOfServicePage() {
  return <LegalDocument title={pages.terms.heading} document={termsOfService(getPrivacyContactEmail())} />;
}
