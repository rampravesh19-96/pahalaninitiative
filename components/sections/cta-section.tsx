import { ArrowRight, Phone } from "lucide-react";
import { ButtonLink } from "@/components/ui/button-link";
import { Container } from "@/components/ui/container";
import { institute } from "@/content/institute";

export function CtaSection() {
  return (
    <section id="contact" className="relative overflow-hidden bg-premium-radial py-28 text-white sm:py-36">
      <div className="absolute inset-0 noise-overlay opacity-30" aria-hidden="true" />
      <Container>
        <div className="relative grid gap-10 rounded-[2.25rem] border border-white/12 bg-white/8 p-8 shadow-luxury backdrop-blur md:p-12 lg:grid-cols-[1fr_0.75fr] lg:items-center">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.28em] text-champagne">
              Start with a conversation
            </p>
            <h2 className="mt-4 font-serif text-4xl font-semibold leading-[1.02] sm:text-6xl">
              Choose discipline before you choose a batch.
            </h2>
            <p className="mt-5 max-w-2xl text-lg leading-8 text-white/72">
              Speak with PAHAL, clarify your exam path, and understand the preparation environment before you begin.
            </p>
          </div>
          <div className="rounded-3xl bg-white p-6 text-midnight shadow-gold">
            <p className="text-sm font-semibold text-graphite/62">A calm first step</p>
            <div className="mt-5 grid gap-3">
              <ButtonLink href="/admissions" className="w-full gap-2">
                <Phone aria-hidden="true" className="h-4 w-4" />
                Admissions
              </ButtonLink>
              <ButtonLink href="/contact" variant="ghost" className="w-full gap-2">
                Contact PAHAL
                <ArrowRight aria-hidden="true" className="h-4 w-4" />
              </ButtonLink>
            </div>
            <p className="mt-5 text-xs leading-5 text-graphite/58">
              Prefer calling? Use {institute.primaryPhone} or {institute.secondaryPhone}. Numbers are managed centrally in config.
            </p>
          </div>
        </div>
      </Container>
    </section>
  );
}
