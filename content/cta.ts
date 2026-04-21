import { institute } from "@/content/institute";

export const trustBadges = [
  {
    value: institute.established,
    label: "A long-view preparation culture"
  },
  {
    value: institute.experienceClaim,
    label: "Discipline across exam cycles"
  },
  {
    value: institute.resultsClaim,
    label: "Outcomes without noise"
  },
  {
    value: "Banking & Insurance",
    label: "One serious academic focus"
  }
] as const;

export const mobileCtas = [
  {
    label: "Call",
    href: `tel:+91${institute.primaryPhone.replace(/\D/g, "")}`
  },
  {
    label: "Enroll",
    href: "/admissions"
  },
  {
    label: "Courses",
    href: "/courses"
  }
] as const;

export const examInterestOptions = [
  "SBI PO / Clerk",
  "IBPS PO / Clerk",
  "RRB PO / Clerk",
  "AAO / ADO / Assistant",
  "Officer & Assistant",
  "Specialist Officer (SO)",
  "Need help choosing"
] as const;
