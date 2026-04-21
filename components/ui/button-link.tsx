import Link from "next/link";
import type { AnchorHTMLAttributes, ReactNode } from "react";
import { cn } from "@/lib/utils";

type ButtonLinkProps = AnchorHTMLAttributes<HTMLAnchorElement> & {
  href: string;
  children: ReactNode;
  variant?: "primary" | "secondary" | "ghost";
};

const variants = {
  primary:
    "bg-gold text-obsidian shadow-gold hover:-translate-y-0.5 hover:bg-champagne hover:shadow-[0_22px_70px_rgba(185,138,53,0.30)] focus-visible:outline-gold",
  secondary:
    "border border-white/24 bg-white/10 text-white backdrop-blur hover:-translate-y-0.5 hover:border-champagne/46 hover:bg-white/16",
  ghost:
    "border border-midnight/12 bg-white text-midnight shadow-sm hover:-translate-y-0.5 hover:border-gold/50 hover:bg-ivory hover:text-oxblood"
};

export function ButtonLink({
  href,
  children,
  className,
  variant = "primary",
  ...props
}: ButtonLinkProps) {
  const isInternal = href.startsWith("/");
  const classes = cn(
    "inline-flex min-h-12 items-center justify-center rounded-full px-6 text-sm font-bold tracking-wide transition duration-300 active:scale-[0.99]",
    variants[variant],
    className
  );

  if (isInternal) {
    return (
      <Link href={href} className={classes} {...props}>
        {children}
      </Link>
    );
  }

  return (
    <a href={href} className={classes} {...props}>
      {children}
    </a>
  );
}
