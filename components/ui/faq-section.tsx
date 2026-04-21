import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";

type Faq = {
  question: string;
  answer: string;
};

type FaqSectionProps = {
  items: readonly Faq[];
  eyebrow?: string;
  title?: string;
  copy?: string;
};

export function FaqSection({
  items,
  eyebrow = "FAQ",
  title = "Clear answers before you begin.",
  copy = "These answers keep the site helpful while avoiding unverified operational details."
}: FaqSectionProps) {
  return (
    <section className="bg-white py-24 sm:py-28">
      <Container className="grid gap-12 lg:grid-cols-[0.85fr_1.15fr]">
        <SectionHeading eyebrow={eyebrow} title={title} copy={copy} />
        <div className="space-y-4">
          {items.map((item) => (
            <details
              key={item.question}
              className="group rounded-[1.5rem] border border-midnight/8 bg-ivory p-6 transition hover:border-gold/32 hover:bg-white hover:shadow-soft-luxury"
            >
              <summary className="cursor-pointer list-none font-serif text-2xl font-semibold text-midnight marker:hidden">
                <span className="flex items-center justify-between gap-4">
                  {item.question}
                  <span className="flex h-8 w-8 flex-none items-center justify-center rounded-full border border-midnight/10 text-sm text-gold transition group-open:rotate-45">
                    +
                  </span>
                </span>
              </summary>
              <p className="mt-4 text-sm leading-7 text-graphite/74">{item.answer}</p>
            </details>
          ))}
        </div>
      </Container>
    </section>
  );
}
