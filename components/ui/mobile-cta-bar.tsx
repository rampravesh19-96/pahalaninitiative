"use client";

import Link from "next/link";
import { Phone } from "lucide-react";
import { mobileCtas } from "@/content/cta";

export function MobileCtaBar() {
  return (
    <div className="mobile-cta-bar fixed inset-x-0 bottom-0 z-50 border-t border-white/12 bg-obsidian/95 px-3 py-3 text-white shadow-2xl backdrop-blur-xl sm:hidden">
      <div className="grid grid-cols-3 gap-2">
        {mobileCtas.map((cta, index) => {
          const isCall = cta.href.startsWith("tel:");

          if (isCall) {
            return (
              <a
                key={cta.href}
                href={cta.href}
                className="inline-flex min-h-11 items-center justify-center gap-2 rounded-full bg-gold px-3 text-xs font-bold text-obsidian shadow-gold"
              >
                <Phone aria-hidden="true" className="h-3.5 w-3.5" />
                {cta.label}
              </a>
            );
          }

          return (
            <Link
              key={cta.href}
              href={cta.href}
              className={index === 1
                ? "inline-flex min-h-11 items-center justify-center rounded-full border border-champagne/28 bg-white/10 px-3 text-xs font-bold text-champagne"
                : "inline-flex min-h-11 items-center justify-center rounded-full border border-white/12 bg-white/6 px-3 text-xs font-bold text-white/78"}
            >
              {cta.label}
            </Link>
          );
        })}
      </div>
    </div>
  );
}
