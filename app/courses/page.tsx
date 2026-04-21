import type { Metadata } from "next";
import { CheckCircle2, GraduationCap, Target, Timer } from "lucide-react";
import { CtaBanner } from "@/components/ui/cta-banner";
import { Container } from "@/components/ui/container";
import { FaqSection } from "@/components/ui/faq-section";
import { InfoCard } from "@/components/ui/info-card";
import { JsonLd } from "@/components/ui/json-ld";
import { PageHero } from "@/components/ui/page-hero";
import { SectionHeading } from "@/components/ui/section-heading";
import { TrustStrip } from "@/components/ui/trust-strip";
import { Footer } from "@/components/sections/footer";
import { SiteHeader } from "@/components/sections/site-header";
import { courses } from "@/content/courses";
import { courseFaqs } from "@/content/faq";
import { pageCopy } from "@/content/pages";
import { breadcrumbJsonLd, faqJsonLd, pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata(
  "Courses",
  "Explore PAHAL's focused Banking and Insurance coaching pathways for SBI, IBPS, RRB, Insurance, private bank, and SO aspirants."
);

const expectations = [
  {
    title: "Concept clarity",
    copy: "Preparation begins with fundamentals and moves toward exam application with restraint.",
    icon: GraduationCap
  },
  {
    title: "Practice rhythm",
    copy: "Regular practice and revision create the rhythm that serious exams demand.",
    icon: Timer
  },
  {
    title: "Target alignment",
    copy: "Course categories stay aligned to Banking and Insurance pathways, not unrelated exam clutter.",
    icon: Target
  }
];

export default function CoursesPage() {
  return (
    <>
      <SiteHeader />
      <JsonLd
        id="courses-breadcrumb-schema"
        data={breadcrumbJsonLd([
          { name: "Home", href: "/" },
          { name: "Courses", href: "/courses" }
        ])}
      />
      <JsonLd id="courses-faq-schema" data={faqJsonLd(courseFaqs)} />
      <main>
        <PageHero
          eyebrow={pageCopy.courses.eyebrow}
          title={pageCopy.courses.title}
          description={pageCopy.courses.description}
          primaryCta={{ href: "/admissions", label: "Start Admission Enquiry" }}
          secondaryCta={{ href: "/results", label: "View Results" }}
        />
        <TrustStrip />

        <section className="paper-texture bg-paper-luxury py-24 sm:py-32">
          <Container>
            <SectionHeading
              eyebrow="Course portfolio"
              title="Six focused tracks. One disciplined preparation culture."
              copy="Each course category is written honestly and can absorb verified batch details later without changing the site architecture."
            />
            <div className="mt-12 grid gap-5 md:grid-cols-2">
              {courses.map((course, index) => (
                <article
                  id={course.slug}
                  key={course.title}
                  className="scroll-mt-28 rounded-[1.75rem] border border-midnight/8 bg-white/92 p-7 shadow-sm backdrop-blur transition hover:-translate-y-1 hover:border-gold/32 hover:shadow-luxury"
                >
                  <div className="flex items-start justify-between gap-5">
                    <div>
                      <p className="text-xs font-bold uppercase tracking-[0.24em] text-oxblood">
                        Pathway 0{index + 1}
                      </p>
                      <h2 className="mt-3 font-serif text-4xl font-semibold leading-tight text-midnight">
                        {course.title}
                      </h2>
                    </div>
                    <span className="rounded-2xl bg-gold/12 p-3 text-gold">
                      <CheckCircle2 aria-hidden="true" className="h-6 w-6" />
                    </span>
                  </div>
                  <p className="mt-5 text-base leading-8 text-graphite/76">{course.description}</p>
                  <div className="mt-7 grid gap-4 sm:grid-cols-2">
                    <div className="rounded-2xl bg-mist p-4">
                      <h3 className="text-sm font-bold uppercase tracking-[0.2em] text-oxblood">Who this is for</h3>
                      <p className="mt-3 text-sm leading-7 text-graphite/72">{course.forWhom}</p>
                    </div>
                    <div className="rounded-2xl bg-mist p-4">
                      <h3 className="text-sm font-bold uppercase tracking-[0.2em] text-oxblood">Expect</h3>
                      <p className="mt-3 text-sm leading-7 text-graphite/72">{course.expectation}</p>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </Container>
        </section>

        <section className="bg-midnight py-20 text-white">
          <Container className="grid gap-8 rounded-[2.25rem] border border-white/10 bg-white/6 p-8 shadow-luxury backdrop-blur md:p-10 lg:grid-cols-[1fr_0.62fr] lg:items-center">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.28em] text-champagne">
                Need help choosing?
              </p>
              <h2 className="mt-4 font-serif text-4xl font-semibold leading-tight sm:text-5xl">
                Discuss your exam path before choosing a track.
              </h2>
              <p className="mt-5 max-w-2xl text-base leading-8 text-white/70">
                If you are unsure between Banking, Insurance, officer, assistant, or SO preparation, begin with a clear conversation.
              </p>
            </div>
            <div className="rounded-3xl bg-white p-6 text-midnight shadow-gold">
              <p className="text-xs font-bold uppercase tracking-[0.22em] text-oxblood">Course guidance</p>
              <h2 className="mt-3 font-serif text-3xl font-semibold">Start with the right track.</h2>
              <p className="mt-3 text-sm leading-7 text-graphite/70">
                A short admission conversation can make the next step clearer.
              </p>
            </div>
          </Container>
        </section>

        <section className="bg-white py-24 sm:py-32">
          <Container>
            <SectionHeading
              eyebrow="Preparation experience"
              title="What the preparation experience is designed to strengthen."
              copy="No exaggerated promise, just the habits that make competitive preparation more mature."
              align="center"
            />
            <div className="mt-12 grid gap-5 md:grid-cols-3">
              {expectations.map((item) => (
                <InfoCard key={item.title} title={item.title} copy={item.copy} icon={item.icon} />
              ))}
            </div>
          </Container>
        </section>

        <FaqSection items={courseFaqs} />
        <CtaBanner
          title="Still choosing your exam path?"
          copy="Speak with PAHAL about your target exam, current preparation level, and suitable course direction."
          secondaryLabel="Contact PAHAL"
          secondaryHref="/contact"
        />
      </main>
      <Footer />
    </>
  );
}
