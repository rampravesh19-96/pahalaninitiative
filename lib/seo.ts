import { courses } from "@/content/courses";
import { institute } from "@/content/institute";

export const educationalOrganizationJsonLd = {
  "@context": "https://schema.org",
  "@type": "EducationalOrganization",
  name: institute.name,
  alternateName: institute.displayName,
  url: institute.siteUrl,
  foundingDate: "2004",
  description: institute.seo.description,
  areaServed: {
    "@type": "City",
    name: institute.city
  },
  telephone: [`+91 ${institute.primaryPhone}`, `+91 ${institute.secondaryPhone}`],
  founder: {
    "@type": "Person",
    name: institute.director
  },
  makesOffer: courses.map((course) => ({
    "@type": "Offer",
    itemOffered: {
      "@type": "Course",
      name: course.title,
      description: course.description
    }
  }))
};

export function pageMetadata(title: string, description: string) {
  return {
    title,
    description,
    openGraph: {
      title: `${title} | ${institute.name}`,
      description,
      images: ["/images/og/pahal-og.jpg"]
    },
    twitter: {
      title: `${title} | ${institute.name}`,
      description,
      images: ["/images/og/pahal-og.jpg"]
    }
  };
}

export function breadcrumbJsonLd(items: Array<{ name: string; href: string }>) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: `${institute.siteUrl}${item.href}`
    }))
  };
}

export function faqJsonLd(items: readonly { question: string; answer: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.answer
      }
    }))
  };
}

export const contactPageJsonLd = {
  "@context": "https://schema.org",
  "@type": "ContactPage",
  name: `Contact ${institute.name}`,
  url: `${institute.siteUrl}/contact`,
  about: {
    "@type": "EducationalOrganization",
    name: institute.name
  }
};
