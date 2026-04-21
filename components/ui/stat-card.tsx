type StatCardProps = {
  value: string;
  label: string;
  detail: string;
};

export function StatCard({ value, label, detail }: StatCardProps) {
  return (
    <article className="relative rounded-[1.75rem] border border-midnight/8 bg-white/92 p-7 shadow-sm backdrop-blur transition hover:-translate-y-1 hover:border-gold/32 hover:shadow-luxury">
      <span className="absolute left-7 top-0 h-1 w-12 rounded-b-full bg-gold" />
      <p className="font-serif text-5xl font-semibold text-midnight">{value}</p>
      <h2 className="mt-3 text-sm font-bold uppercase tracking-[0.22em] text-oxblood">{label}</h2>
      <p className="mt-3 text-sm leading-7 text-graphite/70">{detail}</p>
    </article>
  );
}
