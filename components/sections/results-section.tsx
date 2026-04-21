import { ShieldCheck } from "lucide-react";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { testimonials } from "@/content/testimonials";

export function ResultsSection() {
  return (
    <section id="results" className="bg-white py-28 sm:py-36">
      <Container>
        <div className="grid gap-12 lg:grid-cols-[0.88fr_1.12fr] lg:items-start">
          <SectionHeading
            eyebrow="Results culture"
            title="Outcomes matter. So does how they are presented."
            copy="The site keeps result storytelling credible: the provided selection claim, institutional destinations, and space for verified student stories later."
          />
          <div className="grid gap-5">
            {testimonials.map((testimonial) => (
              <article
                key={testimonial.quote}
                className="rounded-[1.75rem] border border-midnight/8 bg-ivory p-7 transition hover:border-gold/30 hover:bg-white hover:shadow-soft-luxury"
              >
                <div className="flex items-center gap-3">
                  <ShieldCheck aria-hidden="true" className="h-5 w-5 text-gold" />
                  <span className="text-xs font-bold uppercase tracking-[0.22em] text-oxblood">
                    Representative story format
                  </span>
                </div>
                <blockquote className="mt-5 text-lg font-medium leading-8 text-midnight">
                  <span aria-hidden="true">&ldquo;</span>
                  {testimonial.quote}
                  <span aria-hidden="true">&rdquo;</span>
                </blockquote>
                <p className="mt-5 text-sm font-bold text-oxblood">{testimonial.attribution}</p>
                <p className="mt-1 text-xs uppercase tracking-[0.22em] text-graphite/50">
                  {testimonial.context}
                </p>
              </article>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}
