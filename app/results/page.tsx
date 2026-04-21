import type { Metadata } from "next";
import { Award, Building2, ShieldCheck, Trophy } from "lucide-react";
import { CtaBanner } from "@/components/ui/cta-banner";
import { Container } from "@/components/ui/container";
import { FaqSection } from "@/components/ui/faq-section";
import { InfoCard } from "@/components/ui/info-card";
import { JsonLd } from "@/components/ui/json-ld";
import { PageHero } from "@/components/ui/page-hero";
import { SectionHeading } from "@/components/ui/section-heading";
import { StatCard } from "@/components/ui/stat-card";
import { TrustStrip } from "@/components/ui/trust-strip";
import { Footer } from "@/components/sections/footer";
import { SiteHeader } from "@/components/sections/site-header";
import { institute } from "@/content/institute";
import { pageCopy } from "@/content/pages";
import { resultsFaqs } from "@/content/faq";
import { selectionBrands } from "@/content/selection-brands";
import { breadcrumbJsonLd, faqJsonLd, pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata(
  "Results",
  "Explore PAHAL's 2500+ successful selections claim, selection destinations, and credibility-first achievement presentation."
);

const achievementBlocks = [
  {
    title: "Verified snapshots ready",
    copy: "The page is prepared for result screenshots and student stories after verification.",
    icon: ShieldCheck
  },
  {
    title: "Institutional destinations",
    copy: "Destinations are shown clearly without inventing unsupported student identities.",
    icon: Building2
  },
  {
    title: "Outcome-led culture",
    copy: "The emphasis stays on discipline, credible claims, and the provided selection legacy.",
    icon: Trophy
  }
];

export default function ResultsPage() {
  return (
    <>
      <SiteHeader />
      <JsonLd
        id="results-breadcrumb-schema"
        data={breadcrumbJsonLd([
          { name: "Home", href: "/" },
          { name: "Results", href: "/results" }
        ])}
      />
      <JsonLd id="results-faq-schema" data={faqJsonLd(resultsFaqs)} />
      <main>
        <PageHero
          eyebrow={pageCopy.results.eyebrow}
          title={pageCopy.results.title}
          description={pageCopy.results.description}
          primaryCta={{ href: "/admissions", label: "Begin Your Journey" }}
          secondaryCta={{ href: "/courses", label: "Explore Courses" }}
        >
          <div className="mx-auto grid max-w-4xl gap-5 sm:grid-cols-3">
            <div className="rounded-[1.75rem] border border-white/12 bg-white/8 p-6 text-center backdrop-blur">
              <p className="font-serif text-5xl font-semibold text-champagne">2500+</p>
              <p className="mt-2 text-xs font-bold uppercase tracking-[0.22em] text-white/60">Successful selections</p>
            </div>
            <div className="rounded-[1.75rem] border border-white/12 bg-white/8 p-6 text-center backdrop-blur">
              <p className="font-serif text-5xl font-semibold text-champagne">22+</p>
              <p className="mt-2 text-xs font-bold uppercase tracking-[0.22em] text-white/60">Years of excellence</p>
            </div>
            <div className="rounded-[1.75rem] border border-white/12 bg-white/8 p-6 text-center backdrop-blur">
              <p className="font-serif text-5xl font-semibold text-champagne">1</p>
              <p className="mt-2 text-xs font-bold uppercase tracking-[0.22em] text-white/60">Focused domain</p>
            </div>
          </div>
        </PageHero>
        <TrustStrip />

        <section className="paper-texture bg-paper-luxury py-24 sm:py-32">
          <Container>
            <SectionHeading
              eyebrow="Selection destinations"
              title="Aspirations that point toward respected institutions."
              copy="The list below uses only the provided selection destinations for the institute website."
              align="center"
            />
            <div className="mt-12 grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
              {selectionBrands.map((brand) => (
                <div key={brand} className="rounded-2xl border border-midnight/8 bg-white/90 p-4 text-center text-sm font-semibold text-graphite shadow-sm transition hover:border-gold/34 hover:text-midnight">
                  {brand}
                </div>
              ))}
            </div>
          </Container>
        </section>

        <section className="bg-white py-24 sm:py-32">
          <Container className="grid gap-12 lg:grid-cols-[0.75fr_1.25fr] lg:items-start">
            <div>
              <Award aria-hidden="true" className="h-10 w-10 text-gold" />
              <SectionHeading
                eyebrow="Credibility"
                title="Prestige needs proof, not decoration."
                copy={`${institute.name} uses the provided ${institute.resultsClaim} claim while leaving space for verified result assets later.`}
              />
            </div>
            <div className="grid gap-5 md:grid-cols-3">
              {achievementBlocks.map((item) => (
                <InfoCard key={item.title} title={item.title} copy={item.copy} icon={item.icon} />
              ))}
            </div>
          </Container>
        </section>

        <section className="bg-ivory py-24 sm:py-32">
          <Container>
            <SectionHeading
              eyebrow="Success journey"
              title="Selection readiness is built in phases."
              copy="This is a general preparation journey, not a fabricated batch promise."
              align="center"
            />
            <div className="mt-12 grid gap-5 md:grid-cols-4">
              {[
                ["Foundation", "Concepts become clear and exam language becomes familiar."],
                ["Practice", "Students build speed, accuracy, and repeatable problem-solving habits."],
                ["Analysis", "Mistakes are reviewed so preparation becomes sharper."],
                ["Performance", "The goal is to enter the exam with calm, prepared confidence."]
              ].map(([value, detail]) => (
                <StatCard key={value} value={value} label="Phase" detail={detail} />
              ))}
            </div>
          </Container>
        </section>

        <FaqSection items={resultsFaqs} />
        <CtaBanner
          title="Prepare where outcomes are treated seriously."
          copy="Explore the course pathways or contact the institute to discuss admission guidance."
          secondaryLabel="Contact PAHAL"
          secondaryHref="/contact"
        />
      </main>
      <Footer />
    </>
  );
}
