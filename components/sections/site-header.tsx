"use client";

import { Menu, Phone, X } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { ButtonLink } from "@/components/ui/button-link";
import { Container } from "@/components/ui/container";
import { institute } from "@/content/institute";
import { primaryNavItems } from "@/content/navigation";
import { cn, phoneHref } from "@/lib/utils";

export function SiteHeader() {
  const [isOpen, setIsOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    if (!isOpen) {
      document.body.style.overflow = "";
      delete document.body.dataset.menuOpen;
      return;
    }

    document.body.style.overflow = "hidden";
    document.body.dataset.menuOpen = "true";

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setIsOpen(false);
      }
    }

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = "";
      delete document.body.dataset.menuOpen;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen]);

  return (
    <header className="fixed inset-x-0 top-0 z-[70] py-3 sm:py-4">
      {isOpen ? (
        <button
          type="button"
          aria-label="Close navigation menu"
          className="fixed inset-0 z-[71] bg-obsidian/82 backdrop-blur-md transition-opacity lg:hidden"
          onClick={() => setIsOpen(false)}
        />
      ) : null}
      <Container>
        <nav
          aria-label="Primary navigation"
          className="relative z-[73] flex items-center justify-between rounded-full border border-white/14 bg-obsidian/72 px-3 py-3 text-white shadow-2xl backdrop-blur-xl gold-hairline"
        >
          <Link href="/" className="flex min-w-0 items-center gap-3 rounded-full">
            <span className="flex h-11 w-11 flex-none items-center justify-center rounded-full border border-champagne/50 bg-white/10 font-serif text-xl font-bold text-champagne shadow-inner">
              P
            </span>
            <span className="min-w-0">
              <span className="block truncate font-serif text-lg font-semibold leading-none tracking-wide sm:text-xl">
                {institute.name}
              </span>
              <span className="mt-1 block text-[10px] uppercase tracking-[0.28em] text-champagne/74">
                {institute.city} - {institute.established}
              </span>
            </span>
          </Link>

          <div className="hidden items-center gap-5 text-sm font-medium text-white/76 lg:flex">
            {primaryNavItems.map((item) => {
              const isActive = pathname === item.href;

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  aria-current={isActive ? "page" : undefined}
                  className={cn(
                    "rounded-full px-2 py-1 transition hover:text-champagne",
                    isActive && "bg-white/8 text-champagne"
                  )}
                >
                  {item.label}
                </Link>
              );
            })}
          </div>

          <ButtonLink href="/admissions" variant="secondary" className="hidden gap-2 px-5 sm:inline-flex">
            <Phone aria-hidden="true" className="h-4 w-4" />
            Enroll Now
          </ButtonLink>

          <button
            type="button"
            className={cn(
              "inline-flex h-11 w-11 items-center justify-center rounded-full border text-white shadow-lg transition hover:bg-white/14 lg:hidden",
              isOpen ? "border-champagne/40 bg-champagne/14 text-champagne" : "border-white/14 bg-white/8"
            )}
            aria-label={isOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={isOpen}
            aria-controls="mobile-navigation-sheet"
            onClick={() => setIsOpen((value) => !value)}
          >
            {isOpen ? (
              <X aria-hidden="true" className="h-5 w-5" />
            ) : (
              <Menu aria-hidden="true" className="h-5 w-5" />
            )}
          </button>

          {isOpen ? (
            <div
              id="mobile-navigation-sheet"
              className="fixed inset-x-3 top-[5.75rem] z-[72] overflow-hidden rounded-[2rem] border border-champagne/18 bg-obsidian text-white shadow-luxury ring-1 ring-white/8 animate-fade-up lg:hidden"
            >
              <div className="noise-overlay absolute inset-0 opacity-20" aria-hidden="true" />
              <div className="relative p-5">
                <div className="flex items-start justify-between gap-4 border-b border-white/10 pb-4">
                  <div>
                    <p className="font-serif text-2xl font-semibold text-white">{institute.displayName}</p>
                    <p className="mt-1 text-xs font-bold uppercase tracking-[0.24em] text-champagne/72">
                      Premium preparation menu
                    </p>
                  </div>
                  <button
                    type="button"
                    className="inline-flex h-11 w-11 flex-none items-center justify-center rounded-full border border-white/12 bg-white/8 text-champagne transition hover:bg-white/14"
                    aria-label="Close navigation menu"
                    onClick={() => setIsOpen(false)}
                  >
                    <X aria-hidden="true" className="h-5 w-5" />
                  </button>
                </div>

                <div className="mt-4 grid gap-2">
                  {primaryNavItems.map((item) => (
                    <Link
                      key={item.href}
                      href={item.href}
                      onClick={() => setIsOpen(false)}
                      aria-current={pathname === item.href ? "page" : undefined}
                      className={cn(
                        "flex min-h-14 items-center justify-between rounded-2xl border border-transparent px-4 text-base font-semibold text-white/82 transition hover:border-white/10 hover:bg-white/8 hover:text-champagne",
                        pathname === item.href && "border-champagne/22 bg-champagne/10 text-champagne"
                      )}
                    >
                      {item.label}
                      <span className="h-1.5 w-1.5 rounded-full bg-current opacity-50" />
                    </Link>
                  ))}
                </div>

                <div className="mt-5 rounded-3xl border border-white/10 bg-white/7 p-4">
                  <p className="text-xs font-bold uppercase tracking-[0.22em] text-champagne">
                    Ready to discuss?
                  </p>
                  <p className="mt-2 text-sm leading-6 text-white/62">
                    Call or start an admission enquiry with PAHAL.
                  </p>
                  <div className="mt-4 grid gap-3">
                    <ButtonLink href="/admissions" className="w-full px-4 text-sm">
                      Talk to Admissions
                    </ButtonLink>
                    <ButtonLink href={phoneHref(institute.primaryPhone)} variant="secondary" className="w-full px-4 text-sm">
                      Call Now
                    </ButtonLink>
                  </div>
                </div>
              </div>
            </div>
          ) : null}
        </nav>
      </Container>
    </header>
  );
}
