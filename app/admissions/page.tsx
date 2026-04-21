import type { Metadata } from "next";
import { ClipboardCheck, MessageCircle, Phone, UserRoundCheck } from "lucide-react";
import { Container } from "@/components/ui/container";
import { FaqSection } from "@/components/ui/faq-section";
import { InfoCard } from "@/components/ui/info-card";
import { InquiryForm } from "@/components/ui/inquiry-form";
import { JsonLd } from "@/components/ui/json-ld";
import { PageHero } from "@/components/ui/page-hero";
import { SectionHeading } from "@/components/ui/section-heading";
import { TrustStrip } from "@/components/ui/trust-strip";
import { Footer } from "@/components/sections/footer";
import { SiteHeader } from "@/components/sections/site-header";
import { admissionChecklist, admissionFaqs, admissionSteps } from "@/content/admissions";
import { institute } from "@/content/institute";
import { pageCopy } from "@/content/pages";
import { breadcrumbJsonLd, faqJsonLd, pageMetadata } from "@/lib/seo";
import { phoneHref } from "@/lib/utils";

export const metadata: Metadata = pageMetadata(
  "Admissions",
  "Start your admission enquiry for PAHAL - An Initiative. Learn the static admission flow and call the institute for current enrollment details."
);

const nextActions = [
  {
    title: "Call the institute",
    copy: "Use the centrally managed phone numbers to confirm the current admission process.",
    icon: Phone
  },
  {
    title: "Discuss your goal",
    copy: "Share whether you are targeting Banking, Insurance, officer, assistant, or specialist pathways.",
    icon: MessageCircle
  },
  {
    title: "Plan your start",
    copy: "Understand course fit and preparation expectations before joining.",
    icon: UserRoundCheck
  }
];

export default function AdmissionsPage() {
  return (
    <>
      <SiteHeader />
      <JsonLd
        id="admissions-breadcrumb-schema"
        data={breadcrumbJsonLd([
          { name: "Home", href: "/" },
          { name: "Admissions", href: "/admissions" }
        ])}
      />
      <JsonLd id="admissions-faq-schema" data={faqJsonLd(admissionFaqs)} />
      <main>
        <PageHero
          eyebrow={pageCopy.admissions.eyebrow}
          title={pageCopy.admissions.title}
          description={pageCopy.admissions.description}
          primaryCta={{ href: phoneHref(institute.primaryPhone), label: `Call ${institute.primaryPhone}` }}
          secondaryCta={{ href: "/courses", label: "View Courses" }}
        />
        <TrustStrip />

        <section className="paper-texture bg-paper-luxury py-24 sm:py-32">
          <Container>
            <SectionHeading
              eyebrow="Admission process"
              title="A thoughtful first step, before enrollment."
              copy="The website keeps admissions guidance static and honest. Current batches and enrollment details should be confirmed directly with PAHAL."
              align="center"
            />
            <div className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
              {admissionSteps.map((step, index) => (
                <article key={step.title} className="rounded-[1.75rem] border border-midnight/8 bg-white/92 p-7 shadow-sm transition hover:-translate-y-1 hover:border-gold/32 hover:shadow-luxury">
                  <span className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-gold/12 font-serif text-2xl font-semibold text-gold">
                    {index + 1}
                  </span>
                  <h2 className="mt-6 font-serif text-3xl font-semibold leading-tight text-midnight">{step.title}</h2>
                  <p className="mt-4 text-sm leading-7 text-graphite/74">{step.description}</p>
                </article>
              ))}
            </div>
          </Container>
        </section>

        <section className="bg-white py-24 sm:py-32">
          <Container className="grid gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:items-start">
            <SectionHeading
              eyebrow="Before you call"
              title="Arrive at the conversation with clarity."
              copy="A focused enquiry helps PAHAL guide you responsibly without guessing your exam path."
            />
            <div className="rounded-[2rem] border border-midnight/8 bg-ivory p-7 shadow-soft-luxury">
              <ClipboardCheck aria-hidden="true" className="h-8 w-8 text-gold" />
              <ul className="mt-6 grid gap-4">
                {admissionChecklist.map((item) => (
                  <li key={item} className="rounded-2xl border border-midnight/6 bg-white p-4 text-sm font-medium leading-7 text-graphite">
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </Container>
        </section>

        <section className="bg-ivory py-24 sm:py-32">
          <Container>
            <SectionHeading
              eyebrow="Next actions"
              title="Move from interest to a serious preparation decision."
              copy="No form submission is stored by this site. Use phone-based enquiry for current guidance."
              align="center"
            />
            <div className="mt-12 grid gap-5 md:grid-cols-3">
              {nextActions.map((item) => (
                <InfoCard key={item.title} title={item.title} copy={item.copy} icon={item.icon} />
              ))}
            </div>
            <div className="mt-12">
              <InquiryForm context="admissions" />
            </div>
          </Container>
        </section>

        <FaqSection items={admissionFaqs} />
      </main>
      <Footer />
    </>
  );
}
