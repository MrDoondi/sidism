export interface MethodologyStage {
  step: number;
  name: string;
  summary: string;
  detail: string;
}

export const methodology: readonly MethodologyStage[] = [
  {
    step: 1,
    name: "Discover",
    summary: "Understand the business, objectives and challenges.",
    detail:
      "We listen to how your business works today, what you want to achieve and where the current process falls short.",
  },
  {
    step: 2,
    name: "Analyse",
    summary: "Examine the problem, requirements and feasibility.",
    detail:
      "We look closely at the problem, clarify requirements and assess what is feasible within your constraints.",
  },
  {
    step: 3,
    name: "Propose",
    summary: "Define the solution, scope, timeline and commercial terms.",
    detail:
      "We set out a proposed solution, the agreed scope, an expected timeline and the commercial terms before work begins.",
  },
  {
    step: 4,
    name: "Build",
    summary: "Develop the agreed solution.",
    detail: "We develop the agreed solution and keep you informed as the work progresses.",
  },
  {
    step: 5,
    name: "Test",
    summary: "Perform quality assurance and validate agreed requirements.",
    detail: "We check the solution against the agreed requirements and address issues before handover.",
  },
  {
    step: 6,
    name: "Deliver",
    summary: "Complete the handover and provide relevant documentation.",
    detail: "We hand over the completed work together with the documentation needed to use and maintain it.",
  },
  {
    step: 7,
    name: "Support",
    summary: "Provide support and improvements according to the agreed engagement.",
    detail:
      "After delivery, we provide support and improvements in line with the engagement we have agreed with you.",
  },
];
