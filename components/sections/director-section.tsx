import Image from "next/image";
import { Quote } from "lucide-react";
import { Container } from "@/components/ui/container";
import { institute } from "@/content/institute";
import { media } from "@/content/media";

export function DirectorSection() {
  return (
    <section className="relative overflow-hidden bg-midnight py-28 text-white sm:py-36">
      <div className="absolute inset-0 noise-overlay opacity-25" aria-hidden="true" />
      <div className="absolute right-0 top-0 h-full w-1/3 bg-gradient-to-l from-champagne/8 to-transparent" aria-hidden="true" />
      <Container className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:items-center">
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
        <div className="relative pt-8 lg:pt-0">
          <Quote aria-hidden="true" className="h-10 w-10 text-champagne" />
          <p className="mt-6 font-serif text-4xl font-semibold leading-tight sm:text-5xl">
            Serious exams reward habits long before they reward confidence.
          </p>
          <p className="mt-6 max-w-2xl text-lg leading-8 text-white/70">
            Under the guidance of {institute.director}, PAHAL treats preparation as a daily academic practice: precise concepts, rigorous revision, personal accountability, and calm performance under pressure.
          </p>
        </div>
      </Container>
    </section>
  );
}
