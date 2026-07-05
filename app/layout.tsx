import type { Metadata } from "next";
import type { ReactNode } from "react";

import "@/app/globals.css";
import { Footer } from "@/components/footer";
import { Navbar } from "@/components/navbar";
import { getSiteData, portableTextToPlainText } from "@/lib/content";
import { siteConfig } from "@/lib/site";
import { absoluteUrl } from "@/lib/utils";

export async function generateMetadata(): Promise<Metadata> {
  const content = await getSiteData();
  const defaultSeo = content.settings.seo;

  return {
    metadataBase: new URL(siteConfig.url),
    title: {
      default: defaultSeo.title || siteConfig.title,
      template: `%s | ${siteConfig.shortName}`
    },
    description: defaultSeo.description || siteConfig.description,
    keywords: [...siteConfig.keywords],
    category: "Construction materials",
    alternates: {
      canonical: siteConfig.url
    },
    openGraph: {
      type: "website",
      url: siteConfig.url,
      siteName: content.settings.companyName || siteConfig.name,
      title: defaultSeo.title || siteConfig.title,
      description: defaultSeo.description || siteConfig.description,
      locale: "en_NZ",
      images: [
        {
          url: defaultSeo.ogImageUrl || absoluteUrl(siteConfig.ogImage),
          width: 1200,
          height: 630,
          alt:
            defaultSeo.ogImageAlt || "Cemimax New Zealand flooring solutions"
        }
      ]
    },
    twitter: {
      card: "summary_large_image",
      title: defaultSeo.title || siteConfig.title,
      description: defaultSeo.description || siteConfig.description,
      images: [defaultSeo.ogImageUrl || absoluteUrl(siteConfig.ogImage)]
    },
    robots: {
      index: true,
      follow: true
    }
  };
}

export default async function RootLayout({ children }: Readonly<{ children: ReactNode }>) {
  const content = await getSiteData();
  const organizationSchema = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: content.settings.companyName,
    url: siteConfig.url,
    email: content.settings.email,
    telephone: content.settings.phone,
    address: {
      "@type": "PostalAddress",
      streetAddress: portableTextToPlainText(content.settings.address),
      addressCountry: "NZ"
    }
  };

  return (
    <html lang="en-NZ">
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema) }}
        />
        <Navbar
          logo={content.settings.logo}
          phone={content.settings.phone}
          email={content.settings.email}
        />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
