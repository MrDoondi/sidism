export type ServiceCategoryId = "TECHNOLOGY" | "AI_AUTOMATION" | "DIGITAL";

export interface Service {
  id: ServiceCategoryId;
  slug: string;
  title: string;
  summary: string;
  description: string;
  areas: readonly string[];
  problems: readonly string[];
  examples: readonly string[];
}

export const services: readonly Service[] = [
  {
    id: "TECHNOLOGY",
    slug: "technology-software-solutions",
    title: "Technology & Software Solutions",
    summary: "Software designed around the way your business actually works.",
    description:
      "We explore and build software that supports your day-to-day operations, from web applications to internal tools and integrations between the systems you already use.",
    areas: [
      "Custom software development",
      "Web application development",
      "Business-specific software solutions",
      "API and system integrations",
      "Internal business tools",
      "Process and workflow improvements through software",
    ],
    problems: [
      "Spreadsheets and manual steps that no longer keep up with the business",
      "Systems that do not share information with each other",
      "Off-the-shelf tools that do not fit your workflow",
    ],
    examples: [
      "An internal tool for tracking orders, requests or approvals",
      "A web application for customers or staff",
      "Connecting existing business systems through APIs",
    ],
  },
  {
    id: "AI_AUTOMATION",
    slug: "ai-workflow-automation",
    title: "AI & Workflow Automation",
    summary: "Less repetitive work and clearer, more consistent processes.",
    description:
      "We look for routine tasks that can be simplified or automated, and consider where AI services may genuinely help a workflow.",
    areas: [
      "Business process automation",
      "AI-assisted workflows",
      "Repetitive task automation",
      "Data processing and reporting automation",
      "Integration of suitable AI services into business workflows",
      "Intelligent business tools",
    ],
    problems: [
      "Teams spending time on repetitive data entry and reporting",
      "Information handled by hand across several steps",
      "Uncertainty about where AI could be useful in a workflow",
    ],
    examples: [
      "Automating recurring reports and data preparation",
      "Assisting staff with drafting, sorting or summarising information",
      "Routing routine requests to the right people",
    ],
  },
  {
    id: "DIGITAL",
    slug: "digital-business-solutions",
    title: "Digital Business Solutions",
    summary: "Digital experiences that help your business serve customers well.",
    description:
      "We help businesses plan, build and improve websites and digital platforms, and connect them with the systems behind the business.",
    areas: [
      "Business websites",
      "Digital platforms",
      "Website improvements",
      "Digital workflow solutions",
      "Business system integrations",
      "Other appropriate digital solutions",
    ],
    problems: [
      "A website that is hard to maintain or difficult to use on mobile",
      "Customers struggling to find information or get in touch",
      "Digital processes that are disconnected from daily operations",
    ],
    examples: [
      "A clear, fast business website with a reliable enquiry process",
      "Improvements to an existing website or digital platform",
      "Digitising a paper-based or email-based workflow",
    ],
  },
];

export const servicesNote =
  "These categories describe the areas SIDISM is prepared to explore and serve. We discuss each requirement on its own merits and only take on work we can deliver.";
