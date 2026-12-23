export interface Faq {
  question: string;
  answer: string;
}

export const faqs: readonly Faq[] = [
  {
    question: "What kind of businesses does SIDISM work with?",
    answer:
      "We welcome enquiries from startup founders, small and medium-sized businesses, operations and technology teams, and international companies looking for an implementation partner in India.",
  },
  {
    question: "What if I am not sure which service I need?",
    answer:
      "That is common. Describe the business challenge in your enquiry and we will discuss which approach, if any, is appropriate.",
  },
  {
    question: "How does a project usually begin?",
    answer:
      "It begins with a conversation about your objectives and challenges. We then analyse the requirements and propose a scope, timeline and commercial terms before any build work starts.",
  },
  {
    question: "What should I include in my enquiry?",
    answer:
      "A short description of the problem you want to solve, who it affects and any constraints such as existing systems or timing is a good start.",
  },
  {
    question: "How is the information I share used?",
    answer:
      "We use the details you share only to respond to your enquiry and to discuss a potential engagement. Our Privacy Policy explains how this information is handled.",
  },
];
