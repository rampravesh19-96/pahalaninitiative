import { cn } from "@/lib/utils";

type SectionHeadingProps = {
  eyebrow: string;
  title: string;
  copy?: string;
  align?: "left" | "center";
  inverse?: boolean;
};

export function SectionHeading({
  eyebrow,
  title,
  copy,
  align = "left",
  inverse = false
}: SectionHeadingProps) {
  return (
    <div className={cn("max-w-3xl", align === "center" && "mx-auto text-center")}>
      <p
        className={cn(
          "mb-5 inline-flex items-center gap-3 text-xs font-bold uppercase tracking-[0.3em]",
          inverse ? "text-champagne" : "text-oxblood"
        )}
      >
        <span className={cn("h-px w-8", inverse ? "bg-champagne/70" : "bg-gold/70")} />
        {eyebrow}
      </p>
      <h2
        className={cn(
          "font-serif text-[2.6rem] font-semibold leading-[1] sm:text-5xl lg:text-[3.45rem]",
          inverse ? "text-white" : "text-midnight"
        )}
      >
        {title}
      </h2>
      {copy ? (
        <p
          className={cn(
            "mt-6 text-base leading-8 sm:text-lg",
            inverse ? "text-white/72" : "text-graphite/78"
          )}
        >
          {copy}
        </p>
      ) : null}
    </div>
  );
}
