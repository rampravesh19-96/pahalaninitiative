import type { ComponentType } from "react";

type InfoCardProps = {
  title: string;
  copy: string;
  icon?: ComponentType<{ className?: string; "aria-hidden"?: boolean }>;
};

export function InfoCard({ title, copy, icon: Icon }: InfoCardProps) {
  return (
    <article className="rounded-[1.75rem] border border-midnight/8 bg-white/90 p-7 shadow-sm backdrop-blur transition duration-300 hover:-translate-y-1 hover:border-gold/32 hover:shadow-luxury">
      {Icon ? (
        <span className="inline-flex rounded-2xl bg-gold/12 p-3 text-gold">
          <Icon aria-hidden className="h-7 w-7" />
        </span>
      ) : null}
      <h3 className="mt-6 font-serif text-3xl font-semibold leading-tight text-midnight">{title}</h3>
      <p className="mt-4 text-sm leading-7 text-graphite/74">{copy}</p>
    </article>
  );
}
