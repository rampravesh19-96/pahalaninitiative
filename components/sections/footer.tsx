import { Mail, MapPin, Phone } from "lucide-react";
import Link from "next/link";
import { Container } from "@/components/ui/container";
import { institute } from "@/content/institute";
import { footerCourseLinks, primaryNavItems } from "@/content/navigation";
import { phoneHref } from "@/lib/utils";

export function Footer() {
  return (
    <footer className="bg-obsidian py-16 text-white">
      <Container>
        <div className="grid gap-10 lg:grid-cols-[1.1fr_0.75fr_0.85fr_0.8fr]">
          <div>
            <p className="font-serif text-5xl font-semibold">{institute.name}</p>
            <p className="mt-3 max-w-sm text-sm leading-7 text-white/62">
              {institute.positioning}. A disciplined preparation brand for serious aspirants.
            </p>
            <div className="mt-6 inline-flex rounded-full border border-champagne/24 px-4 py-2 text-xs font-bold uppercase tracking-[0.22em] text-champagne">
              {institute.established} - {institute.resultsClaim}
            </div>
          </div>

          <div>
            <h2 className="text-sm font-bold uppercase tracking-[0.22em] text-champagne">Quick links</h2>
            <div className="mt-5 space-y-3 text-sm text-white/70">
              {primaryNavItems.slice(1).map((item) => (
                <Link key={item.href} href={item.href} className="block transition hover:text-champagne">
                  {item.label}
                </Link>
              ))}
            </div>
          </div>

          <div>
            <h2 className="text-sm font-bold uppercase tracking-[0.22em] text-champagne">Courses</h2>
            <div className="mt-5 space-y-3 text-sm text-white/70">
              {footerCourseLinks.map((item) => (
                <Link key={item.href} href={item.href} className="block transition hover:text-champagne">
                  {item.label}
                </Link>
              ))}
            </div>
          </div>

          <div>
            <h2 className="text-sm font-bold uppercase tracking-[0.22em] text-champagne">Contact</h2>
            <div className="mt-5 space-y-3 text-sm text-white/70">
              <a href={phoneHref(institute.primaryPhone)} className="flex items-center gap-3 transition hover:text-champagne">
                <Phone aria-hidden="true" className="h-4 w-4" />
                {institute.primaryPhone}
              </a>
              <a href={phoneHref(institute.secondaryPhone)} className="flex items-center gap-3 transition hover:text-champagne">
                <Phone aria-hidden="true" className="h-4 w-4" />
                {institute.secondaryPhone}
              </a>
              <a href={`mailto:${institute.email}`} className="flex items-center gap-3 transition hover:text-champagne">
                <Mail aria-hidden="true" className="h-4 w-4" />
                {institute.email}
              </a>
              <p className="flex items-start gap-3 leading-7">
                <MapPin aria-hidden="true" className="mt-1 h-4 w-4 flex-none" />
                {institute.city}, Bihar
              </p>
            </div>
            <p className="mt-4 text-xs leading-5 text-white/42">
              Full street address can be added once confirmed.
            </p>
          </div>
        </div>

        <div className="mt-12 border-t border-white/10 pt-6 text-xs text-white/42">
          (c) {new Date().getFullYear()} {institute.name}. All rights reserved.
        </div>
      </Container>
    </footer>
  );
}
