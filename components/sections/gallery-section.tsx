import Image from "next/image";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { galleryItems } from "@/content/gallery";

export function GallerySection() {
  return (
    <section className="paper-texture bg-paper-luxury py-28 sm:py-36">
      <Container>
        <SectionHeading
          eyebrow="Campus preview"
          title="Representative academic imagery with premium framing."
          copy="The gallery uses local demo photos today and can be replaced with verified classroom, guidance, and result photos without redesign."
        />
        <div className="mt-12 grid gap-5 md:grid-cols-3">
          {galleryItems.map((item, index) => (
            <figure
              key={item.src}
              className={index === 0 ? "md:col-span-2" : undefined}
            >
              <div className="overflow-hidden rounded-[1.75rem] border border-midnight/10 bg-midnight p-2 shadow-luxury">
                <Image
                  src={item.src}
                  alt={item.alt}
                  width={index === 0 ? 920 : 520}
                  height={index === 0 ? 620 : 620}
                  className="aspect-[4/3] h-full w-full rounded-[1.25rem] object-cover opacity-92 transition duration-500 hover:scale-[1.025]"
                />
              </div>
              <figcaption className="mt-4 text-sm font-semibold uppercase tracking-[0.2em] text-graphite/58">
                {item.title}
              </figcaption>
            </figure>
          ))}
        </div>
      </Container>
    </section>
  );
}
