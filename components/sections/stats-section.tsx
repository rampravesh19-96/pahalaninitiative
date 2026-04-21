import { Container } from "@/components/ui/container";
import { stats } from "@/content/stats";

export function StatsSection() {
  return (
    <section aria-label="PAHAL trust statistics" className="-mt-12 relative z-20">
      <Container>
        <div className="grid overflow-hidden rounded-[2rem] bg-white shadow-luxury ring-1 ring-midnight/6 sm:grid-cols-2 lg:grid-cols-4">
          {stats.map((stat) => (
            <article key={stat.label} className="relative border-b border-midnight/8 p-7 last:border-b-0 sm:odd:border-r lg:border-b-0 lg:border-r lg:last:border-r-0">
              <span className="absolute left-7 top-0 h-1 w-12 rounded-b-full bg-gold" />
              <p className="font-serif text-5xl font-semibold text-midnight">{stat.value}</p>
              <h2 className="mt-2 text-sm font-bold uppercase tracking-[0.2em] text-oxblood">
                {stat.label}
              </h2>
              <p className="mt-3 text-sm leading-6 text-graphite/70">{stat.detail}</p>
            </article>
          ))}
        </div>
      </Container>
    </section>
  );
}
