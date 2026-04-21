import type { ReactNode } from "react";
import { ArrowRight } from "lucide-react";
import { ButtonLink } from "@/components/ui/button-link";
import { Container } from "@/components/ui/container";
import { cn } from "@/lib/utils";

type PageHeroProps = {
  eyebrow: string;
  title: string;
  description: string;
  primaryCta?: {
    href: string;
    label: string;
  };
  secondaryCta?: {
    href: string;
    label: string;
  };
  children?: ReactNode;
  compact?: boolean;
};

export function PageHero({
  eyebrow,
  title,
  description,
  primaryCta,
  secondaryCta,
  children,
  compact = false
}: PageHeroProps) {
  return (
    <section
      id="top"
      className={cn(
        "relative isolate overflow-hidden bg-premium-radial text-white",
        compact ? "pt-32 pb-20" : "pt-36 pb-24 sm:pt-44 sm:pb-32"
      )}
    >
      <div className="noise-overlay absolute inset-0 opacity-40" aria-hidden="true" />
      <div
        className="absolute left-1/2 top-24 h-72 w-72 -translate-x-1/2 rounded-full bg-champagne/10 blur-3xl"
        aria-hidden="true"
      />
      <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-ivory to-transparent" aria-hidden="true" />
      <Container className="relative z-10">
        <div className="mx-auto max-w-4xl text-center">
          <p className="mb-5 inline-flex items-center gap-3 rounded-full border border-champagne/34 bg-white/8 px-4 py-2 text-xs font-bold uppercase tracking-[0.28em] text-champagne">
            <span className="h-px w-8 bg-champagne/72" />
            {eyebrow}
          </p>
          <h1 className="font-serif text-[3.15rem] font-semibold leading-[0.92] tracking-[-0.01em] sm:text-6xl lg:text-[4.85rem]">
            {title}
          </h1>
          <p className="mx-auto mt-7 max-w-2xl text-lg leading-8 text-white/74 sm:text-xl">
            {description}
          </p>
          {(primaryCta || secondaryCta) ? (
            <div className="mt-9 flex flex-col items-center justify-center gap-4 sm:flex-row">
              {primaryCta ? (
                <ButtonLink href={primaryCta.href} className="gap-2">
                  {primaryCta.label}
                  <ArrowRight aria-hidden="true" className="h-4 w-4" />
                </ButtonLink>
              ) : null}
              {secondaryCta ? (
                <ButtonLink href={secondaryCta.href} variant="secondary">
                  {secondaryCta.label}
                </ButtonLink>
              ) : null}
            </div>
          ) : null}
        </div>
        {children ? <div className="mt-14">{children}</div> : null}
      </Container>
    </section>
  );
}
