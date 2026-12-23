export const site = {
  name: "SIDISM",
  tagline: "Understand the Challenge. Deliver the Solution.",
  description:
    "SIDISM is a customer-first B2B solutions company. We work with businesses to understand their challenges and deliver practical, reliable technology, automation and digital solutions.",
  locale: "en",
} as const;

export interface NavLink {
  href: string;
  label: string;
}

export const primaryNav: readonly NavLink[] = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/solutions", label: "Solutions" },
  { href: "/how-we-work", label: "How We Work" },
  { href: "/contact", label: "Contact" },
];

export const legalNav: readonly NavLink[] = [
  { href: "/privacy-policy", label: "Privacy Policy" },
  { href: "/terms-of-service", label: "Terms of Service" },
];

export interface PageMeta {
  path: string;
  title: string;
  heading: string;
  description: string;
}

export const pages = {
  home: {
    path: "/",
    title: "SIDISM | Understand the Challenge. Deliver the Solution.",
    heading: "Understand the Challenge. Deliver the Solution.",
    description:
      "SIDISM helps startups and growing businesses understand their challenges and deliver practical technology, automation and digital solutions.",
  },
  about: {
    path: "/about",
    title: "About SIDISM | A Customer-First B2B Solutions Company",
    heading: "About SIDISM",
    description:
      "Learn how SIDISM approaches business challenges with a customer-first philosophy built on clarity, transparency and accountability.",
  },
  solutions: {
    path: "/solutions",
    title: "Solutions | SIDISM",
    heading: "Solutions built around your business",
    description:
      "Explore the areas SIDISM is prepared to work in: Technology & Software Solutions, AI & Workflow Automation and Digital Business Solutions.",
  },
  howWeWork: {
    path: "/how-we-work",
    title: "How We Work | SIDISM",
    heading: "How we work with you",
    description:
      "SIDISM's seven-stage working approach: Discover, Analyse, Propose, Build, Test, Deliver and Support.",
  },
  contact: {
    path: "/contact",
    title: "Discuss Your Project | SIDISM",
    heading: "Discuss your project",
    description:
      "Tell SIDISM about your business challenge or project. Share your requirements and we will get in touch to discuss them.",
  },
  privacy: {
    path: "/privacy-policy",
    title: "Privacy Policy | SIDISM",
    heading: "Privacy Policy",
    description:
      "How SIDISM collects, uses, stores and protects the information you share through this website, and how to exercise your privacy rights.",
  },
  terms: {
    path: "/terms-of-service",
    title: "Terms of Service | SIDISM",
    heading: "Terms of Service",
    description:
      "The terms that apply to your use of the SIDISM website, including website usage, intellectual property and limitations of liability.",
  },
} as const satisfies Record<string, PageMeta>;

export const launchPages: readonly PageMeta[] = Object.values(pages);

export const primaryCta: NavLink = { href: "/contact", label: "Discuss Your Project" };
export const secondaryCta: NavLink = { href: "/solutions", label: "Explore Our Solutions" };

export interface ValueProposition {
  title: string;
  description: string;
}

export const valuePropositions: readonly ValueProposition[] = [
  {
    title: "Understanding before solutions",
    description:
      "We start by learning about your business, objectives and constraints before recommending any solution.",
  },
  {
    title: "Practical and appropriate",
    description:
      "We look for solutions that fit the problem. If a simpler approach will do the job, we will say so.",
  },
  {
    title: "Transparency and accountability",
    description:
      "Scope, timelines and commercial terms are agreed up front, and we keep communication clear throughout the work.",
  },
  {
    title: "Long-term relationships",
    description:
      "We aim to build working relationships that continue beyond a single project, as your business grows.",
  },
];

export interface Application {
  title: string;
  description: string;
}

export const applications: readonly Application[] = [
  {
    title: "Startups and new ventures",
    description: "Teams shaping a first product or an internal tool and looking for a thoughtful implementation partner.",
  },
  {
    title: "Small and medium-sized businesses",
    description: "Owners and managers who want to replace manual work with clearer, more reliable processes.",
  },
  {
    title: "Operations and technology teams",
    description: "Teams connecting systems, improving workflows and making better use of business data.",
  },
  {
    title: "International businesses",
    description: "Companies looking for an implementation partner in India for software and digital work.",
  },
];
