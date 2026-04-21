import { CheckCircle2 } from "lucide-react";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { institute } from "@/content/institute";

const pillars = [
  "Clear concepts before speed drills",
  "Practice built around exam temperament",
  "One focused Banking & Insurance lane",
  "Mentoring shaped by long institutional discipline"
];

export function AboutSection() {
  return (
    <section id="about" className="paper-texture bg-paper-luxury py-28 sm:py-36">
      <Container className="grid gap-14 lg:grid-cols-[0.88fr_1.12fr] lg:items-center">
        <SectionHeading
          eyebrow="About PAHAL"
          title="A preparation culture for students who are ready to be serious."
          copy={`${institute.name} has shaped Banking and Insurance preparation in ${institute.city} through clarity, restraint, and selection-minded mentoring since 2004.`}
        />
        <div className="relative rounded-[2.25rem] border border-midnight/8 bg-white/88 p-8 shadow-luxury backdrop-blur">
          <span className="absolute -top-3 left-8 rounded-full bg-midnight px-4 py-2 text-xs font-bold uppercase tracking-[0.22em] text-champagne">
            PAHAL method
          </span>
          <p className="font-serif text-3xl font-semibold leading-tight text-midnight">
            Narrow focus is the point: fewer distractions, deeper preparation, better exam composure.
          </p>
          <div className="mt-8 grid gap-4">
            {pillars.map((pillar) => (
              <div key={pillar} className="flex gap-3 rounded-2xl border border-midnight/6 bg-mist p-4 transition hover:border-gold/28 hover:bg-white">
                <CheckCircle2 aria-hidden="true" className="mt-1 h-5 w-5 flex-none text-gold" />
                <p className="text-sm font-medium leading-6 text-graphite">{pillar}</p>
              </div>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}
