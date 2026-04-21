import Image from "next/image";
import { ArrowRight, Award, BookOpenCheck, Landmark, ShieldCheck } from "lucide-react";
import { ButtonLink } from "@/components/ui/button-link";
import { Container } from "@/components/ui/container";
import { institute } from "@/content/institute";
import { media } from "@/content/media";

export function HeroSection() {
  return (
    <section id="top" className="relative isolate min-h-screen overflow-hidden bg-premium-radial pt-32 text-white">
      <div className="noise-overlay absolute inset-0 opacity-45" aria-hidden="true" />
      <div className="absolute left-[12%] top-28 hidden h-px w-64 bg-gradient-to-r from-transparent via-champagne/40 to-transparent lg:block" aria-hidden="true" />
      <div className="absolute right-[8%] top-40 hidden h-64 w-px bg-gradient-to-b from-transparent via-champagne/28 to-transparent lg:block" aria-hidden="true" />
      <div className="absolute left-1/2 top-24 h-72 w-72 -translate-x-1/2 rounded-full bg-champagne/10 blur-3xl" aria-hidden="true" />
      <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-ivory to-transparent" aria-hidden="true" />

      <Container className="relative z-10 grid min-h-[calc(100vh-8rem)] items-center gap-14 pb-24 lg:grid-cols-[1.08fr_0.92fr]">
        <div className="animate-fade-up">
          <p className="mb-5 inline-flex items-center gap-3 rounded-full border border-champagne/36 bg-white/8 px-4 py-2 text-xs font-bold uppercase tracking-[0.28em] text-champagne">
            <span className="h-1.5 w-1.5 rounded-full bg-champagne" />
            {institute.established} - {institute.city}
          </p>
          <h1 className="max-w-5xl font-serif text-[3.55rem] font-semibold leading-[0.86] tracking-[-0.01em] sm:text-7xl lg:text-[6.15rem]">
            Serious preparation for the exams that change a career.
          </h1>
          <p className="mt-7 max-w-2xl text-lg leading-8 text-white/76 sm:text-xl">
            {institute.name} is built for Banking and Insurance aspirants who want disciplined mentoring, focused practice, and the quiet confidence to perform.
          </p>
          <div className="mt-9 flex flex-col gap-4 sm:flex-row">
            <ButtonLink href="/admissions" className="gap-2">
              Start Your Enquiry <ArrowRight aria-hidden="true" className="h-4 w-4" />
            </ButtonLink>
            <ButtonLink href="/courses" variant="secondary">
              See Course Tracks
            </ButtonLink>
          </div>
          <p className="mt-4 text-sm leading-6 text-white/56">
            Prefer a direct conversation? Call {institute.primaryPhone} for current admission guidance.
          </p>

          <div className="mt-11 grid max-w-2xl gap-3 sm:grid-cols-3">
            {[
              { icon: Award, value: "2500+", label: "Successful selections" },
              { icon: ShieldCheck, value: "22+", label: "Years of excellence" },
              { icon: BookOpenCheck, value: "One", label: "Exclusive exam focus" }
            ].map((item) => {
              const Icon = item.icon;

              return (
                <div
                  key={item.label}
                  className="rounded-3xl border border-white/12 bg-white/[0.07] p-4 backdrop-blur transition hover:-translate-y-1 hover:border-champagne/34 hover:bg-white/[0.105]"
                >
                  <Icon aria-hidden="true" className="h-5 w-5 text-champagne" />
                  <p className="mt-4 font-serif text-3xl font-semibold text-white">{item.value}</p>
                  <p className="mt-1 text-xs uppercase tracking-[0.2em] text-white/54">{item.label}</p>
                </div>
              );
            })}
          </div>
        </div>

        <div className="relative animate-fade-up lg:justify-self-end" style={{ animationDelay: "160ms" }}>
          <div className="absolute -left-5 top-16 hidden h-24 w-24 rounded-full border border-champagne/34 lg:block" aria-hidden="true" />
          <div className="relative overflow-hidden rounded-[2.4rem] border border-white/14 bg-white/10 p-3 shadow-luxury backdrop-blur">
            <Image
              src={media.hero.src}
              alt={media.hero.alt}
              width={760}
              height={900}
              priority
              className="aspect-[4/5] rounded-[1.8rem] object-cover"
            />
            <div className="absolute inset-x-7 top-7 rounded-full border border-white/16 bg-obsidian/66 px-5 py-3 text-xs font-bold uppercase tracking-[0.22em] text-champagne backdrop-blur">
              Representative academic environment
            </div>
            <div className="absolute bottom-7 left-7 right-7 rounded-3xl border border-white/16 bg-obsidian/82 p-5 backdrop-blur">
              <div className="flex items-start gap-4">
                <span className="rounded-2xl bg-champagne/18 p-3 text-champagne">
                  <Award aria-hidden="true" className="h-6 w-6" />
                </span>
                <div>
                  <p className="font-semibold">{institute.resultsClaim}</p>
                  <p className="mt-1 text-sm leading-6 text-white/66">
                    A legacy framed around outcomes, discipline, and verified institutional destinations.
                  </p>
                </div>
              </div>
            </div>
          </div>
          <div className="absolute -right-3 top-10 hidden animate-slow-float rounded-2xl border border-white/14 bg-white px-5 py-4 text-midnight shadow-gold lg:block">
            <div className="flex items-center gap-3">
              <Landmark aria-hidden="true" className="h-5 w-5 text-gold" />
              <span className="text-sm font-bold">Focused since 2004</span>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
