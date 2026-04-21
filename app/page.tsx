import type { Metadata } from "next";
import { AboutSection } from "@/components/sections/about-section";
import { CoursesSection } from "@/components/sections/courses-section";
import { CtaSection } from "@/components/sections/cta-section";
import { DirectorSection } from "@/components/sections/director-section";
import { Footer } from "@/components/sections/footer";
import { GallerySection } from "@/components/sections/gallery-section";
import { HeroSection } from "@/components/sections/hero-section";
import { ResultsSection } from "@/components/sections/results-section";
import { SelectionBrandsSection } from "@/components/sections/selection-brands-section";
import { SiteHeader } from "@/components/sections/site-header";
import { StatsSection } from "@/components/sections/stats-section";
import { WhyChooseSection } from "@/components/sections/why-choose-section";
import { TrustStrip } from "@/components/ui/trust-strip";

export const metadata: Metadata = {
  title: "Banking & Insurance Coaching in Bhagalpur",
  description:
    "PAHAL - An Initiative is a premium coaching institute in Bhagalpur with exclusive focus on Banking and Insurance aspirants."
};

export default function HomePage() {
  return (
    <>
      <SiteHeader />
      <main>
        <HeroSection />
        <StatsSection />
        <TrustStrip />
        <AboutSection />
        <DirectorSection />
        <CoursesSection />
        <SelectionBrandsSection />
        <WhyChooseSection />
        <ResultsSection />
        <GallerySection />
        <CtaSection />
      </main>
      <Footer />
    </>
  );
}
