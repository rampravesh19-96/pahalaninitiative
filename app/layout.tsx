import type { Metadata } from "next";
import type { ReactNode } from "react";
import { Cormorant_Garamond, Inter } from "next/font/google";
import Script from "next/script";
import "@/app/globals.css";
import { MobileCtaBar } from "@/components/ui/mobile-cta-bar";
import { institute } from "@/content/institute";
import { educationalOrganizationJsonLd } from "@/lib/seo";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap"
});

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  variable: "--font-serif",
  display: "swap",
  weight: ["500", "600", "700"]
});

export const metadata: Metadata = {
  metadataBase: new URL(institute.siteUrl),
  title: {
    default: institute.seo.defaultTitle,
    template: `%s | ${institute.name}`
  },
  description: institute.seo.description,
  keywords: [...institute.seo.keywords],
  alternates: {
    canonical: "/"
  },
  icons: {
    icon: "/favicon.ico"
  },
  openGraph: {
    title: institute.seo.defaultTitle,
    description: institute.seo.description,
    url: institute.siteUrl,
    siteName: institute.name,
    locale: "en_IN",
    type: "website",
    images: [
      {
        url: "/images/og/pahal-og.jpg",
        width: 1200,
        height: 630,
        alt: `${institute.name} coaching institute in ${institute.city}`
      }
    ]
  },
  twitter: {
    card: "summary_large_image",
    title: institute.seo.defaultTitle,
    description: institute.seo.description,
    images: ["/images/og/pahal-og.jpg"]
  },
  robots: {
    index: true,
    follow: true
  }
};

export default function RootLayout({
  children
}: Readonly<{
  children: ReactNode;
}>) {
  return (
    <html lang="en-IN" className={`${inter.variable} ${cormorant.variable}`}>
      <body className="font-sans antialiased">
        <Script
          id="educational-organization-schema"
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(educationalOrganizationJsonLd)
          }}
        />
        {children}
        <MobileCtaBar />
      </body>
    </html>
  );
}
