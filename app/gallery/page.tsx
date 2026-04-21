import type { Metadata } from "next";
import Image from "next/image";
import { CtaBanner } from "@/components/ui/cta-banner";
import { Container } from "@/components/ui/container";
import { PageHero } from "@/components/ui/page-hero";
import { SectionHeading } from "@/components/ui/section-heading";
import { TrustStrip } from "@/components/ui/trust-strip";
import { Footer } from "@/components/sections/footer";
import { SiteHeader } from "@/components/sections/site-header";
import { galleryItems } from "@/content/gallery";
import { pageCopy } from "@/content/pages";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata(
  "Gallery",
  "View representative academic demo photos for classroom, guidance, success moments, and institute life, all powered by local image data."
);

const categories = Array.from(new Set(galleryItems.map((item) => item.category)));

export default function GalleryPage() {
  return (
    <>
      <SiteHeader />
      <main>
        <PageHero
          eyebrow={pageCopy.gallery.eyebrow}
          title={pageCopy.gallery.title}
          description={pageCopy.gallery.description}
          primaryCta={{ href: "/admissions", label: "Admission Enquiry" }}
          secondaryCta={{ href: "/contact", label: "Contact PAHAL" }}
        />
        <TrustStrip />

        <section className="paper-texture bg-paper-luxury py-24 sm:py-32">
          <Container>
            <SectionHeading
              eyebrow="Image library"
              title="A gallery structure designed for real institute proof."
              copy="Each image is referenced from local content metadata, so replacing or expanding the gallery stays straightforward."
            />
            <div className="mt-8 flex flex-wrap gap-3">
              {categories.map((category) => (
                <span
                  key={category}
                  className="rounded-full border border-midnight/10 bg-white/82 px-4 py-2 text-xs font-bold uppercase tracking-[0.22em] text-oxblood"
                >
                  {category}
                </span>
              ))}
            </div>
            <div className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
              {galleryItems.map((item, index) => (
                <figure
                  key={item.src}
                  className={index === 0 || index === 5 ? "lg:col-span-2" : undefined}
                >
                  <div className="group overflow-hidden rounded-[1.75rem] border border-midnight/10 bg-midnight p-2 shadow-luxury transition duration-300 hover:-translate-y-1 hover:border-gold/40">
                    <Image
                      src={item.src}
                      alt={item.alt}
                      width={index === 0 || index === 5 ? 1040 : 640}
                      height={720}
                      className="aspect-[4/3] h-full w-full rounded-[1.25rem] object-cover opacity-92 transition duration-500 group-hover:scale-[1.025]"
                    />
                  </div>
                  <figcaption className="mt-4 flex items-center justify-between gap-4">
                    <span className="font-serif text-2xl font-semibold text-midnight">{item.title}</span>
                    <span className="rounded-full bg-gold/12 px-3 py-1 text-xs font-bold uppercase tracking-[0.18em] text-oxblood">
                      {item.category}
                    </span>
                  </figcaption>
                </figure>
              ))}
            </div>
          </Container>
        </section>

        <CtaBanner
          title="Let the photos become proof, then let the conversation begin."
          copy="These representative demo photos are locally managed and can be replaced with verified PAHAL photography when ready."
          secondaryLabel="Explore Courses"
          secondaryHref="/courses"
        />
      </main>
      <Footer />
    </>
  );
}
