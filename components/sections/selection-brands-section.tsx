import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { selectionBrands } from "@/content/selection-brands";

export function SelectionBrandsSection() {
  const marqueeItems = [...selectionBrands, ...selectionBrands];

  return (
    <section className="overflow-hidden bg-premium-radial py-28 text-white sm:py-36">
      <div className="section-rule mb-16" aria-hidden="true" />
      <Container>
        <SectionHeading
          eyebrow="Students selected in"
          title="Aspirations that reach India's leading institutions."
          copy="PAHAL students have moved into respected public sector banks, insurance institutions, regulatory bodies, and private banking roles."
          inverse
          align="center"
        />
      </Container>
      <div className="mask-fade mt-12 overflow-hidden">
        <div className="flex w-max animate-marquee gap-4">
          {marqueeItems.map((brand, index) => (
            <div
              key={`${brand}-${index}`}
              className="flex min-w-56 items-center justify-center rounded-full border border-white/12 bg-white/8 px-7 py-4 text-sm font-semibold text-white/82 backdrop-blur shadow-sm"
            >
              {brand}
            </div>
          ))}
        </div>
      </div>
      <Container>
        <div className="mt-10 grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
          {selectionBrands.slice(0, 10).map((brand) => (
            <div key={brand} className="rounded-2xl border border-white/10 bg-white/6 p-4 text-center text-sm text-white/70 transition hover:border-champagne/34 hover:text-white">
              {brand}
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
