import { Container } from "@/components/ui/container";
import { trustBadges } from "@/content/cta";

type TrustStripProps = {
  tone?: "light" | "dark";
};

export function TrustStrip({ tone = "light" }: TrustStripProps) {
  const dark = tone === "dark";

  return (
    <section className={dark ? "bg-midnight py-12 text-white" : "bg-white py-12 text-midnight"}>
      <Container>
        <div className={dark
          ? "grid gap-px overflow-hidden rounded-[2rem] border border-white/12 bg-white/10 p-px shadow-luxury sm:grid-cols-2 lg:grid-cols-4"
          : "grid gap-px overflow-hidden rounded-[2rem] border border-midnight/8 bg-midnight/8 p-px shadow-soft-luxury sm:grid-cols-2 lg:grid-cols-4"}
        >
          {trustBadges.map((badge) => (
            <div
              key={badge.value}
              className={dark
                ? "bg-white/7 p-5"
                : "bg-white p-5"}
            >
              <p className={dark ? "font-serif text-2xl font-semibold text-champagne" : "font-serif text-2xl font-semibold text-midnight"}>
                {badge.value}
              </p>
              <p className={dark ? "mt-2 text-xs font-bold uppercase tracking-[0.2em] text-white/54" : "mt-2 text-xs font-bold uppercase tracking-[0.2em] text-graphite/54"}>
                {badge.label}
              </p>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
