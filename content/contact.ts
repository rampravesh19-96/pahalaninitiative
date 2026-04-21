import { institute } from "@/content/institute";

export const contactCards = [
  {
    title: "Primary admissions line",
    value: institute.primaryPhone,
    description: "Best first contact for course and enrollment discussion."
  },
  {
    title: "Secondary contact",
    value: institute.secondaryPhone,
    description: "Use this number if the primary line is unavailable."
  },
  {
    title: "Location",
    value: `${institute.city}, Bihar`,
    description: "Exact street address should be added only after confirmation."
  }
] as const;

export const contactFaqs = [
  {
    question: "Where is PAHAL located?",
    answer:
      "PAHAL is located in Bhagalpur, Bihar. This site intentionally does not publish an unconfirmed street address."
  },
  {
    question: "Which number should I call first?",
    answer:
      `You can start with ${institute.primaryPhone}. The secondary number is ${institute.secondaryPhone}.`
  },
  {
    question: "Can I ask about course suitability before admission?",
    answer:
      "Yes. Prospective students should call and discuss their target exam, preparation level, and course fit."
  }
] as const;
