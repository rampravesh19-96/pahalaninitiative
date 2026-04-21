import type { Metadata } from "next";
import Image from "next/image";
import { Award, BookOpenCheck, Compass, ShieldCheck } from "lucide-react";
import { CtaBanner } from "@/components/ui/cta-banner";
import { Container } from "@/components/ui/container";
import { InfoCard } from "@/components/ui/info-card";
import { PageHero } from "@/components/ui/page-hero";
import { SectionHeading } from "@/components/ui/section-heading";
import { StatCard } from "@/components/ui/stat-card";
import { TrustStrip } from "@/components/ui/trust-strip";
import { Footer } from "@/components/sections/footer";
import { SiteHeader } from "@/components/sections/site-header";
import { institute } from "@/content/institute";
import { media } from "@/content/media";
import { pageCopy } from "@/content/pages";
import { stats } from "@/content/stats";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata(
  "About PAHAL",
  "Learn about PAHAL - An Initiative, Bhagalpur's premium Banking and Insurance coaching institute with a focused preparation culture since 2004."
);

const philosophy = [
  {
    title: "Narrow focus",
    copy: "PAHAL keeps its public positioning centered on Banking and Insurance preparation, giving aspirants a clearer academic path.",
    icon: Compass
  },
  {
    title: "Disciplined learning",
    copy: "The preparation language is built around consistency, clarity, practice, and performance under pressure.",
    icon: BookOpenCheck
  },
  {
    title: "Trust over noise",
    copy: "The brand avoids unsupported claims and stays anchored to verifiable institute facts and selection-oriented preparation.",
    icon: ShieldCheck
  }
];

export default function AboutPage() {
  return (
    <>
      <SiteHeader />
      <main>
        <PageHero
          eyebrow={pageCopy.about.eyebrow}
          title={pageCopy.about.title}
          description={pageCopy.about.description}
          primaryCta={{ href: "/courses", label: "Explore Courses" }}
          secondaryCta={{ href: "/contact", label: "Talk to PAHAL" }}
        />
        <TrustStrip />

        <section className="paper-texture bg-paper-luxury py-24 sm:py-32">
          <Container className="grid gap-12 lg:grid-cols-[0.95fr_1.05fr] lg:items-center">
            <SectionHeading
              eyebrow="Institute story"
              title="Not a broad coaching promise. A focused preparation identity."
              copy={`${institute.name} represents a serious academic environment in ${institute.city}: prepare deeply, practice consistently, and stay aligned with Banking and Insurance selection goals.`}
            />
            <div className="grid gap-5 sm:grid-cols-2">
              {stats.slice(0, 4).map((stat) => (
                <StatCard key={stat.label} value={stat.value} label={stat.label} detail={stat.detail} />
              ))}
            </div>
          </Container>
        </section>

        <section className="relative overflow-hidden bg-midnight py-24 text-white sm:py-32">
          <div className="absolute inset-0 noise-overlay opacity-25" aria-hidden="true" />
          <Container className="relative grid gap-12 lg:grid-cols-[0.82fr_1.18fr] lg:items-center">
            <div className="relative max-w-md">
              <Image
                src={media.director.src}
                alt={media.director.alt}
                width={620}
                height={720}
                className="aspect-[5/6] rounded-[2rem] object-cover shadow-luxury ring-1 ring-white/12"
              />
              <div className="absolute -bottom-6 left-6 right-6 rounded-3xl border border-white/12 bg-white p-5 text-midnight shadow-gold">
                <p className="text-xs font-bold uppercase tracking-[0.24em] text-oxblood">
                  {institute.directorRole}
                </p>
                <h2 className="mt-1 font-serif text-3xl font-semibold">{institute.director}</h2>
              </div>
            </div>
            <div className="pt-8 lg:pt-0">
              <Award aria-hidden="true" className="h-10 w-10 text-champagne" />
              <p className="mt-6 font-serif text-4xl font-semibold leading-tight sm:text-5xl">
                The institute voice is disciplined, personal, and anchored in outcomes.
              </p>
              <p className="mt-6 max-w-2xl text-lg leading-8 text-white/70">
                Under the direction of {institute.director}, PAHAL remains centered on Banking and Insurance aspirants, with preparation framed as a serious daily practice.
              </p>
            </div>
          </Container>
        </section>

        <section className="bg-white py-24 sm:py-32">
          <Container>
            <SectionHeading
              eyebrow="Why PAHAL"
              title="A sharper way to prepare for competitive exams."
              copy="PAHAL keeps the message restrained and the academic direction clear: fewer distractions, stronger habits, better readiness."
              align="center"
            />
            <div className="mt-12 grid gap-5 md:grid-cols-3">
              {philosophy.map((item) => (
                <InfoCard key={item.title} title={item.title} copy={item.copy} icon={item.icon} />
              ))}
            </div>
          </Container>
        </section>

        <CtaBanner
          title="Understand the PAHAL way before you begin."
          copy="Explore the course pathways or speak directly with the institute for clear admission guidance."
          secondaryLabel="Contact PAHAL"
          secondaryHref="/contact"
        />
      </main>
      <Footer />
    </>
  );
}
