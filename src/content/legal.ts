export interface LegalSection {
  heading: string;
  paragraphs: readonly string[];
  bullets?: readonly string[];
}

export interface LegalDocument {
  intro: string;
  lastUpdated: string;
  sections: readonly LegalSection[];
}

export const LEGAL_LAST_UPDATED = "23 December 2026";
export const ENQUIRY_RETENTION_MONTHS = 12;

export function privacyPolicy(contactEmail: string): LegalDocument {
  return {
    lastUpdated: LEGAL_LAST_UPDATED,
    intro:
      "This Privacy Policy explains how SIDISM handles personal information submitted through this website. We collect only the information needed to respond to business enquiries.",
    sections: [
      {
        heading: "Information we collect",
        paragraphs: [
          "When you submit the enquiry form on our Contact page, we collect the information you choose to provide:",
        ],
        bullets: [
          "Your full name and business email address (required).",
          "A description of your project or business challenge (required).",
          "Your company name, country, phone or WhatsApp number and area of interest (optional).",
          "The date and time of your enquiry and a record that you agreed to this policy.",
          "A one-way, keyed hash of your IP address, used only to limit automated or abusive submissions. We do not store your raw IP address with your enquiry.",
        ],
      },
      {
        heading: "Why we collect it",
        paragraphs: [
          "We use this information to review and respond to your enquiry, to understand your requirements and to discuss a possible engagement with you.",
          "We rely on your consent, given when you submit the form, and on our legitimate interest in responding to business enquiries.",
        ],
      },
      {
        heading: "How enquiry information is used",
        paragraphs: [
          "Enquiry information is used only by SIDISM to communicate with you about your enquiry. We do not sell your personal information or share it for advertising.",
          "We use service providers to host this website, store enquiry records and deliver email. These providers process information on our behalf and only for these purposes.",
        ],
      },
      {
        heading: "How information is stored and protected",
        paragraphs: [
          "Enquiry information is stored in a managed database hosted by a cloud infrastructure provider. Access is restricted to authorised personnel who need it to handle enquiries.",
          "Information is transmitted over encrypted connections, and access to the database is protected by authentication and access controls.",
        ],
      },
      {
        heading: "Website analytics and cookies",
        paragraphs: [
          "This website does not use advertising cookies. Where analytics are used, we use privacy-friendly, cookieless analytics that do not track you across websites.",
          "If we introduce cookie-based analytics in future, we will ask for your consent before using them.",
        ],
      },
      {
        heading: "Data retention",
        paragraphs: [
          `We keep enquiries that do not lead to an engagement for up to ${ENQUIRY_RETENTION_MONTHS} months from the date they are received, after which they are deleted.`,
          "If an enquiry leads to an engagement, we keep the related information for as long as needed to manage that business relationship and to meet legal, accounting or regulatory obligations.",
        ],
      },
      {
        heading: "Your choices and rights",
        paragraphs: [
          "Depending on where you live, you may have rights over your personal information, including under the Digital Personal Data Protection Act, 2023 in India and applicable laws in other countries. You may ask us to:",
        ],
        bullets: [
          "Confirm whether we hold your personal information and give you access to it.",
          "Correct information that is inaccurate or incomplete.",
          "Erase your information.",
          "Withdraw consent for future communication.",
        ],
      },
      {
        heading: "Privacy contact",
        paragraphs: [
          `To make a request or raise a concern about your personal information, email us at ${contactEmail}. Please include your enquiry reference if you have one so we can find your enquiry.`,
          "We may need to verify your identity before acting on a request.",
        ],
      },
      {
        heading: "Changes to this policy",
        paragraphs: [
          "We may update this policy from time to time. The date at the top of this page shows when it was last updated.",
        ],
      },
    ],
  };
}

export function termsOfService(contactEmail: string): LegalDocument {
  return {
    lastUpdated: LEGAL_LAST_UPDATED,
    intro:
      "These Terms of Service apply to your use of the SIDISM website. By using this website, you agree to these terms.",
    sections: [
      {
        heading: "Website usage",
        paragraphs: ["You may use this website for lawful business purposes. You agree not to:"],
        bullets: [
          "Use the website in a way that breaks any applicable law.",
          "Attempt to gain unauthorised access to the website or its systems.",
          "Submit automated, abusive or misleading enquiries.",
          "Interfere with the operation or security of the website.",
        ],
      },
      {
        heading: "Intellectual property",
        paragraphs: [
          "The content of this website, including text, layout and branding, belongs to SIDISM or its licensors unless stated otherwise. You may view and share links to this website. You may not copy or reuse its content for commercial purposes without our written permission.",
        ],
      },
      {
        heading: "Accuracy and limitations of website information",
        paragraphs: [
          "We aim to keep the information on this website accurate and current. The website describes the areas in which SIDISM is prepared to work. It is general information and does not constitute an offer, a commitment to provide any particular service or professional advice.",
        ],
      },
      {
        heading: "Enquiries and communication",
        paragraphs: [
          "Submitting an enquiry does not create a contract or an obligation for either party. Any engagement with SIDISM begins only when both parties agree to its scope and terms in writing.",
          "Please do not send confidential information through the enquiry form. We will discuss confidentiality arrangements before any engagement begins.",
        ],
      },
      {
        heading: "Limitations of liability",
        paragraphs: [
          "The website is provided on an as-is basis. To the extent permitted by law, SIDISM is not liable for any loss arising from your use of, or inability to use, this website or from reliance on its content.",
          "Nothing in these terms limits liability that cannot be limited under applicable law.",
        ],
      },
      {
        heading: "Privacy",
        paragraphs: ["Our Privacy Policy explains how we handle personal information you submit through this website."],
      },
      {
        heading: "Applicable law",
        paragraphs: [
          "These terms are governed by the laws of India, subject to any mandatory consumer or data-protection rights that apply to you in your own jurisdiction.",
        ],
      },
      {
        heading: "Contact",
        paragraphs: [`If you have questions about these terms, email us at ${contactEmail}.`],
      },
    ],
  };
}
