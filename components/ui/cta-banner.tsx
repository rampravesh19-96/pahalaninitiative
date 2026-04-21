import { ArrowRight, Phone } from "lucide-react";
import { ButtonLink } from "@/components/ui/button-link";
import { Container } from "@/components/ui/container";
import { institute } from "@/content/institute";
import { phoneHref } from "@/lib/utils";

type CtaBannerProps = {
  eyebrow?: string;
  title: string;
  copy: string;
  primaryLabel?: string;
  primaryHref?: string;
  secondaryLabel?: string;
  secondaryHref?: string;
};

export function CtaBanner({
  eyebrow = "Next step",
  title,
  copy,
  primaryLabel = "Talk to Admissions",
  primaryHref = phoneHref(institute.primaryPhone),
  secondaryLabel = "View Courses",
  secondaryHref = "/courses"
}: CtaBannerProps) {
  return (
    <section className="relative overflow-hidden bg-premium-radial py-24 text-white sm:py-28">
      <div className="noise-overlay absolute inset-0 opacity-30" aria-hidden="true" />
      <Container>
        <div className="relative grid gap-9 rounded-[2.35rem] border border-white/12 bg-white/8 p-8 shadow-luxury backdrop-blur md:p-12 lg:grid-cols-[1fr_0.55fr] lg:items-center">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.28em] text-champagne">{eyebrow}</p>
            <h2 className="mt-4 max-w-3xl font-serif text-4xl font-semibold leading-[1.02] sm:text-5xl">
              {title}
            </h2>
            <p className="mt-5 max-w-2xl text-base leading-8 text-white/72 sm:text-lg">
              {copy}
            </p>
          </div>
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-1">
            <ButtonLink href={primaryHref} className="gap-2">
              <Phone aria-hidden="true" className="h-4 w-4" />
              {primaryLabel}
            </ButtonLink>
            <ButtonLink href={secondaryHref} variant="secondary" className="gap-2">
              {secondaryLabel}
              <ArrowRight aria-hidden="true" className="h-4 w-4" />
            </ButtonLink>
          </div>
        </div>
      </Container>
    </section>
  );
}
