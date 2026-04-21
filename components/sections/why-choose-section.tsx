import { BookOpenCheck, GraduationCap, LineChart, ShieldCheck } from "lucide-react";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";

const reasons = [
  {
    title: "Focused exam strategy",
    copy: "Preparation is mapped around Banking and Insurance patterns, not diluted across unrelated exams.",
    icon: BookOpenCheck
  },
  {
    title: "Experienced academic leadership",
    copy: "A legacy since 2004 gives students a mature preparation culture and strong mentoring expectations.",
    icon: GraduationCap
  },
  {
    title: "Practice-led progress",
    copy: "Regular drills, analysis, and revision habits help students convert knowledge into marks.",
    icon: LineChart
  },
  {
    title: "Trustworthy guidance",
    copy: "Clear communication, realistic preparation, and a premium environment for disciplined aspirants.",
    icon: ShieldCheck
  }
];

export function WhyChooseSection() {
  return (
    <section className="paper-texture bg-paper-luxury py-28 sm:py-36">
      <Container>
        <SectionHeading
          eyebrow="Why choose PAHAL"
          title="A refined preparation culture built around results."
          copy="The institute experience is designed to keep students focused, confident, and accountable throughout the selection journey."
          align="center"
        />
        <div className="mt-12 grid gap-5 md:grid-cols-2">
          {reasons.map((reason) => {
            const Icon = reason.icon;
            return (
              <article key={reason.title} className="rounded-[1.75rem] border border-midnight/8 bg-white/90 p-7 shadow-sm backdrop-blur transition duration-300 hover:-translate-y-1 hover:border-gold/32 hover:shadow-luxury">
                <span className="inline-flex rounded-2xl bg-gold/12 p-3 text-gold">
                  <Icon aria-hidden="true" className="h-7 w-7" />
                </span>
                <h3 className="mt-6 font-serif text-3xl font-semibold text-midnight">{reason.title}</h3>
                <p className="mt-4 text-sm leading-7 text-graphite/74">{reason.copy}</p>
              </article>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
