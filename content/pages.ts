import { institute } from "@/content/institute";

export const pageCopy = {
  about: {
    eyebrow: "About PAHAL",
    title: "A focused academic house for Banking and Insurance aspirants.",
    description:
      `${institute.name} brings a disciplined, selection-minded preparation culture to serious aspirants in ${institute.city}.`
  },
  courses: {
    eyebrow: "Courses",
    title: "Choose the exam path. Prepare with intent.",
    description:
      "Focused Banking and Insurance course tracks for students who want structure before speed, clarity before confidence."
  },
  results: {
    eyebrow: "Results",
    title: "A selection legacy, presented with restraint.",
    description:
      `${institute.resultsClaim}, respected institutional destinations, and room for verified success stories without invented names.`
  },
  gallery: {
    eyebrow: "Gallery",
    title: "A quieter look inside the preparation environment.",
    description:
      "Locally managed image sections for classrooms, guidance sessions, institute life, and result moments."
  },
  admissions: {
    eyebrow: "Admissions",
    title: "Begin with the right conversation.",
    description:
      "Clarify your target exam, understand the preparation path, and connect directly with PAHAL for current enrollment guidance."
  },
  contact: {
    eyebrow: "Contact",
    title: "Speak with PAHAL before you decide.",
    description:
      "Use the verified contact numbers and discuss your Banking or Insurance preparation path directly with the institute."
  }
} as const;
