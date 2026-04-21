import type { Metadata } from "next";
import { MapPin, MessageCircle, Phone } from "lucide-react";
import { ButtonLink } from "@/components/ui/button-link";
import { Container } from "@/components/ui/container";
import { FaqSection } from "@/components/ui/faq-section";
import { InquiryForm } from "@/components/ui/inquiry-form";
import { JsonLd } from "@/components/ui/json-ld";
import { PageHero } from "@/components/ui/page-hero";
import { SectionHeading } from "@/components/ui/section-heading";
import { TrustStrip } from "@/components/ui/trust-strip";
import { Footer } from "@/components/sections/footer";
import { SiteHeader } from "@/components/sections/site-header";
import { contactCards, contactFaqs } from "@/content/contact";
import { institute } from "@/content/institute";
import { pageCopy } from "@/content/pages";
import { breadcrumbJsonLd, contactPageJsonLd, faqJsonLd, pageMetadata } from "@/lib/seo";
import { phoneHref } from "@/lib/utils";

export const metadata: Metadata = pageMetadata(
  "Contact",
  "Contact PAHAL - An Initiative in Bhagalpur for Banking and Insurance coaching admission enquiries using the verified phone numbers."
);

export default function ContactPage() {
  return (
    <>
      <SiteHeader />
      <JsonLd
        id="contact-breadcrumb-schema"
        data={breadcrumbJsonLd([
          { name: "Home", href: "/" },
          { name: "Contact", href: "/contact" }
        ])}
      />
      <JsonLd id="contact-page-schema" data={contactPageJsonLd} />
      <JsonLd id="contact-faq-schema" data={faqJsonLd(contactFaqs)} />
      <main>
        <PageHero
          eyebrow={pageCopy.contact.eyebrow}
          title={pageCopy.contact.title}
          description={pageCopy.contact.description}
          primaryCta={{ href: phoneHref(institute.primaryPhone), label: `Call ${institute.primaryPhone}` }}
          secondaryCta={{ href: "/admissions", label: "Admissions" }}
        />
        <TrustStrip />

        <section className="paper-texture bg-paper-luxury py-24 sm:py-32">
          <Container>
            <SectionHeading
              eyebrow="Contact details"
              title="A direct line to begin the right conversation."
              copy="Phone numbers are pulled from the central institute config, so updates happen in one place."
              align="center"
            />
            <div className="mt-12 grid gap-5 md:grid-cols-3">
              {contactCards.map((card) => (
                <article key={card.title} className="rounded-[1.75rem] border border-midnight/8 bg-white/92 p-7 shadow-sm transition hover:-translate-y-1 hover:border-gold/32 hover:shadow-luxury">
                  <p className="text-xs font-bold uppercase tracking-[0.24em] text-oxblood">{card.title}</p>
                  <h2 className="mt-4 font-serif text-3xl font-semibold text-midnight">{card.value}</h2>
                  <p className="mt-4 text-sm leading-7 text-graphite/74">{card.description}</p>
                </article>
              ))}
            </div>
          </Container>
        </section>

        <section className="bg-white py-24 sm:py-32">
          <Container className="grid gap-8 lg:grid-cols-[0.9fr_1.1fr] lg:items-stretch">
            <div className="rounded-[2rem] border border-midnight/8 bg-ivory p-8 shadow-luxury">
              <Phone aria-hidden="true" className="h-8 w-8 text-gold" />
              <h2 className="mt-6 font-serif text-4xl font-semibold text-midnight">
                Speak directly with PAHAL before you choose.
              </h2>
              <p className="mt-4 text-base leading-8 text-graphite/74">
                Ask about course suitability, current admissions, and preparation direction. This site does not publish unconfirmed batch timings or exact street address.
              </p>
              <div className="mt-7 grid gap-3 sm:grid-cols-2">
                <ButtonLink href={phoneHref(institute.primaryPhone)} className="gap-2">
                  <Phone aria-hidden="true" className="h-4 w-4" />
                  Primary
                </ButtonLink>
                <ButtonLink href={phoneHref(institute.secondaryPhone)} variant="ghost" className="gap-2">
                  <MessageCircle aria-hidden="true" className="h-4 w-4" />
                  Secondary
                </ButtonLink>
              </div>
            </div>
            <div className="relative min-h-[24rem] overflow-hidden rounded-[2rem] border border-midnight/8 bg-premium-radial p-8 text-white shadow-luxury">
              <div className="noise-overlay absolute inset-0 opacity-35" aria-hidden="true" />
              <div className="relative flex h-full flex-col justify-between">
                <div>
                  <MapPin aria-hidden="true" className="h-9 w-9 text-champagne" />
                  <h2 className="mt-6 font-serif text-5xl font-semibold">Bhagalpur, Bihar</h2>
                  <p className="mt-5 max-w-md text-base leading-8 text-white/70">
                    Static location panel prepared for a future verified map or full address. No unconfirmed street detail is shown.
                  </p>
                </div>
                <div className="mt-10 rounded-3xl border border-white/12 bg-white/8 p-5 backdrop-blur">
                  <p className="text-xs font-bold uppercase tracking-[0.22em] text-champagne">Location note</p>
                  <p className="mt-3 text-sm leading-7 text-white/68">
                    Add exact address only after confirmation in the institute content file.
                  </p>
                </div>
              </div>
            </div>
          </Container>
        </section>

        <section className="bg-ivory py-24 sm:py-32">
          <Container className="grid gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:items-start">
            <SectionHeading
              eyebrow="Inquiry support"
              title="Shape your question before you call."
              copy="This static form does not store submissions. It helps future lead-flow design while keeping the launch site honest."
            />
            <InquiryForm context="contact" />
          </Container>
        </section>

        <FaqSection items={contactFaqs} />
      </main>
      <Footer />
    </>
  );
}
