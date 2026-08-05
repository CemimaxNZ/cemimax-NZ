import demoContent from "@/content/site-content.json";
import {
  productCatalogCategories,
  productCatalogDownloads,
  productCatalogProducts
} from "@/content/product-catalog";
import { unstable_noStore as noStore } from "next/cache";
import { groq } from "next-sanity";

import { sanityReadClient } from "@/lib/sanity";

export type PortableTextBlock = {
  _type: string;
  _key?: string;
  style?: string;
  children?: Array<{
    _type: string;
    _key?: string;
    text?: string;
    marks?: string[];
  }>;
  markDefs?: Array<{
    _key: string;
    _type: string;
    href?: string;
  }>;
  listItem?: string;
  level?: number;
};

export type PortableTextValue = PortableTextBlock[];

export type LinkValue = {
  label: string;
  href: string;
  style?: "primary" | "secondary" | "accent";
  openInNewTab?: boolean;
};

export type ImageValue = {
  url: string;
  alt?: string;
};

export type SeoValue = {
  title?: string;
  description?: string;
  ogImageUrl?: string | null;
  ogImageAlt?: string | null;
};

export type DownloadValue = {
  label: string;
  fileUrl?: string | null;
  externalUrl?: string | null;
};

export type SiteData = {
  settings: {
    companyName: string;
    shortName: string;
    tagline: string;
    logo: ImageValue | null;
    companyDescription: PortableTextValue;
    email: string;
    phone: string;
    whatsapp: string;
    address: PortableTextValue;
    socialLinks: Array<{ platform: string; url: string }>;
    seo: SeoValue;
  };
  home: {
    seo: SeoValue;
    eyebrow: string;
    heroTitle: string;
    heroSubtitle: PortableTextValue;
    heroBackgroundImage: ImageValue | null;
    heroVisual: ImageValue | null;
    heroCtas: LinkValue[];
    benefits: Array<{ title: string; body: PortableTextValue; iconKey?: string }>;
    whyTitle: string;
    whyDescription: PortableTextValue;
    whyItems: Array<{ title: string; body: PortableTextValue; iconKey?: string }>;
    categoriesTitle: string;
    categoriesDescription: PortableTextValue;
    applicationsTitle: string;
    applicationsDescription: PortableTextValue;
    projectsTitle: string;
    projectsDescription: PortableTextValue;
    supportItems: string[];
    ctaBanner: {
      eyebrow?: string;
      title: string;
      description: PortableTextValue;
      primaryCta?: LinkValue | null;
      secondaryCta?: LinkValue | null;
    };
    testimonials: Array<{
      quote: PortableTextValue;
      name?: string;
      role?: string;
      company?: string;
    }>;
  };
  productsPage: {
    seo: SeoValue;
    eyebrow: string;
    title: string;
    description: PortableTextValue;
    categoriesIntroTitle: string;
    categoriesIntroDescription: PortableTextValue;
    ctaBanner: {
      eyebrow?: string;
      title: string;
      description: PortableTextValue;
      primaryCta?: LinkValue | null;
      secondaryCta?: LinkValue | null;
    };
  };
  applicationsPage: {
    seo: SeoValue;
    eyebrow: string;
    title: string;
    description: PortableTextValue;
    ctaBanner: {
      eyebrow?: string;
      title: string;
      description: PortableTextValue;
      primaryCta?: LinkValue | null;
      secondaryCta?: LinkValue | null;
    };
  };
  projectsPage: {
    seo: SeoValue;
    eyebrow: string;
    title: string;
    description: PortableTextValue;
    ctaBanner: {
      eyebrow?: string;
      title: string;
      description: PortableTextValue;
      primaryCta?: LinkValue | null;
      secondaryCta?: LinkValue | null;
    };
  };
  blogPage: {
    seo: SeoValue;
    eyebrow: string;
    title: string;
    description: PortableTextValue;
  };
  downloadsPage: {
    seo: SeoValue;
    eyebrow: string;
    title: string;
    description: PortableTextValue;
  };
  contactPage: {
    seo: SeoValue;
    eyebrow: string;
    title: string;
    description: PortableTextValue;
    sidebarTitle: string;
    sidebarNoteTitle: string;
    sidebarNoteDescription: PortableTextValue;
  };
  productCategories: Array<{
    title: string;
    slug?: string;
    description: PortableTextValue;
  }>;
  products: Array<{
    title: string;
    slug?: string;
    category: {
      title: string;
      slug?: string;
    };
    image: ImageValue | null;
    shortDescription: PortableTextValue;
    applicationUse: PortableTextValue;
    specifications: PortableTextValue;
    highlights: string[];
    downloads: DownloadValue[];
  }>;
  applications: Array<{
    title: string;
    slug?: string;
    iconKey: string;
    description: PortableTextValue;
    details: string[];
  }>;
  projects: Array<{
    title: string;
    slug?: string;
    location: string;
    sector: string;
    problem: PortableTextValue;
    solution: PortableTextValue;
    result: PortableTextValue;
    beforeImage: ImageValue | null;
    afterImage: ImageValue | null;
  }>;
  blogPosts: Array<{
    title: string;
    slug: string;
    excerpt: PortableTextValue;
    coverImage: ImageValue | null;
    publishedAt?: string;
    body: PortableTextValue;
    seo: SeoValue;
  }>;
  downloads: Array<{
    title: string;
    slug?: string;
    category?: string;
    description: PortableTextValue;
    fileUrl?: string | null;
    relatedProductTitle?: string | null;
    seo: SeoValue;
  }>;
};

const siteDataQuery = groq`{
  "settings": *[_type == "siteSettings" && _id == "siteSettings"][0]{
    "companyName": companyName,
    "shortName": shortName,
    "tagline": tagline,
    "logo": {
      "url": logo.asset->url,
      "alt": logo.alt
    },
    "companyDescription": companyDescription,
    "email": email,
    "phone": phone,
    "whatsapp": whatsapp,
    "address": address,
    "socialLinks": socialLinks[]{
      platform,
      url
    },
    "seo": {
      "title": seo.title,
      "description": seo.description,
      "ogImageUrl": seo.ogImage.asset->url,
      "ogImageAlt": seo.ogImage.alt
    }
  },
  "home": *[_type == "homePage" && _id == "homePage"][0]{
    "seo": {
      "title": seo.title,
      "description": seo.description,
      "ogImageUrl": seo.ogImage.asset->url,
      "ogImageAlt": seo.ogImage.alt
    },
    eyebrow,
    "heroTitle": heroTitle,
    "heroSubtitle": heroSubtitle,
    "heroBackgroundImage": {
      "url": heroBackgroundImage.asset->url,
      "alt": heroBackgroundImage.alt
    },
    "heroVisual": {
      "url": heroVisual.asset->url,
      "alt": heroVisual.alt
    },
    "heroCtas": heroCtas[]{
      label,
      href,
      style,
      openInNewTab
    },
    "benefits": benefits[]{
      title,
      "body": body,
      iconKey
    },
    whyTitle,
    "whyDescription": whyDescription,
    "whyItems": whyItems[]{
      title,
      "body": body,
      iconKey
    },
    categoriesTitle,
    "categoriesDescription": categoriesDescription,
    applicationsTitle,
    "applicationsDescription": applicationsDescription,
    projectsTitle,
    "projectsDescription": projectsDescription,
    supportItems,
    "ctaBanner": {
      eyebrow: ctaBanner.eyebrow,
      title: ctaBanner.title,
      "description": ctaBanner.description,
      "primaryCta": ctaBanner.primaryCta{
        label,
        href,
        style,
        openInNewTab
      },
      "secondaryCta": ctaBanner.secondaryCta{
        label,
        href,
        style,
        openInNewTab
      }
    },
    "testimonials": testimonials[]{
      quote,
      name,
      role,
      company
    }
  },
  "productsPage": *[_type == "productsPage" && _id == "productsPage"][0]{
    "seo": {
      "title": seo.title,
      "description": seo.description,
      "ogImageUrl": seo.ogImage.asset->url,
      "ogImageAlt": seo.ogImage.alt
    },
    eyebrow,
    title,
    description,
    categoriesIntroTitle,
    categoriesIntroDescription,
    "ctaBanner": {
      eyebrow: ctaBanner.eyebrow,
      title: ctaBanner.title,
      "description": ctaBanner.description,
      "primaryCta": ctaBanner.primaryCta{
        label,
        href,
        style,
        openInNewTab
      },
      "secondaryCta": ctaBanner.secondaryCta{
        label,
        href,
        style,
        openInNewTab
      }
    }
  },
  "applicationsPage": *[_type == "applicationsPage" && _id == "applicationsPage"][0]{
    "seo": {
      "title": seo.title,
      "description": seo.description,
      "ogImageUrl": seo.ogImage.asset->url,
      "ogImageAlt": seo.ogImage.alt
    },
    eyebrow,
    title,
    description,
    "ctaBanner": {
      eyebrow: ctaBanner.eyebrow,
      title: ctaBanner.title,
      "description": ctaBanner.description,
      "primaryCta": ctaBanner.primaryCta{
        label,
        href,
        style,
        openInNewTab
      },
      "secondaryCta": ctaBanner.secondaryCta{
        label,
        href,
        style,
        openInNewTab
      }
    }
  },
  "projectsPage": *[_type == "projectsPage" && _id == "projectsPage"][0]{
    "seo": {
      "title": seo.title,
      "description": seo.description,
      "ogImageUrl": seo.ogImage.asset->url,
      "ogImageAlt": seo.ogImage.alt
    },
    eyebrow,
    title,
    description,
    "ctaBanner": {
      eyebrow: ctaBanner.eyebrow,
      title: ctaBanner.title,
      "description": ctaBanner.description,
      "primaryCta": ctaBanner.primaryCta{
        label,
        href,
        style,
        openInNewTab
      },
      "secondaryCta": ctaBanner.secondaryCta{
        label,
        href,
        style,
        openInNewTab
      }
    }
  },
  "blogPage": *[_type == "blogPage" && _id == "blogPage"][0]{
    "seo": {
      "title": seo.title,
      "description": seo.description,
      "ogImageUrl": seo.ogImage.asset->url,
      "ogImageAlt": seo.ogImage.alt
    },
    eyebrow,
    title,
    description
  },
  "downloadsPage": *[_type == "downloadsPage" && _id == "downloadsPage"][0]{
    "seo": {
      "title": seo.title,
      "description": seo.description,
      "ogImageUrl": seo.ogImage.asset->url,
      "ogImageAlt": seo.ogImage.alt
    },
    eyebrow,
    title,
    description
  },
  "contactPage": *[_type == "contactPage" && _id == "contactPage"][0]{
    "seo": {
      "title": seo.title,
      "description": seo.description,
      "ogImageUrl": seo.ogImage.asset->url,
      "ogImageAlt": seo.ogImage.alt
    },
    eyebrow,
    title,
    description,
    sidebarTitle,
    sidebarNoteTitle,
    sidebarNoteDescription
  },
  "productCategories": *[_type == "productCategory"] | order(sortOrder asc, title asc){
    title,
    "slug": slug.current,
    description
  },
  "products": *[_type == "product"] | order(sortOrder asc, title asc){
    title,
    "slug": slug.current,
    "category": category->{
      title,
      "slug": slug.current
    },
    "image": {
      "url": image.asset->url,
      "alt": coalesce(image.alt, title)
    },
    shortDescription,
    applicationUse,
    specifications,
    highlights,
    "downloads": downloads[]{
      label,
      "fileUrl": file.asset->url,
      externalUrl
    }
  },
  "applications": *[_type == "application"] | order(sortOrder asc, title asc){
    title,
    "slug": slug.current,
    iconKey,
    description,
    details
  },
  "projects": *[_type == "project"] | order(sortOrder asc, title asc){
    title,
    "slug": slug.current,
    location,
    sector,
    problem,
    solution,
    result,
    "beforeImage": {
      "url": beforeImage.asset->url,
      "alt": coalesce(beforeImage.alt, title)
    },
    "afterImage": {
      "url": afterImage.asset->url,
      "alt": coalesce(afterImage.alt, title)
    }
  },
  "blogPosts": *[_type == "post"] | order(publishedAt desc){
    title,
    "slug": slug.current,
    excerpt,
    "coverImage": {
      "url": coverImage.asset->url,
      "alt": coalesce(coverImage.alt, title)
    },
    publishedAt,
    body,
    "seo": {
      "title": seo.title,
      "description": seo.description,
      "ogImageUrl": seo.ogImage.asset->url,
      "ogImageAlt": seo.ogImage.alt
    }
  },
  "downloads": *[_type == "download"] | order(category asc, title asc){
    title,
    "slug": slug.current,
    category,
    description,
    "fileUrl": file.asset->url,
    "relatedProductTitle": relatedProduct->title,
    "seo": {
      "title": seo.title,
      "description": seo.description,
      "ogImageUrl": seo.ogImage.asset->url,
      "ogImageAlt": seo.ogImage.alt
    }
  }
}`;

function textToPortableText(text?: string): PortableTextValue {
  if (!text) {
    return [];
  }

  return text
    .split("\n")
    .map((line, index) => line.trim())
    .filter(Boolean)
    .map((line, index) => ({
      _type: "block",
      _key: `block-${index}`,
      style: "normal",
      children: [
        {
          _type: "span",
          _key: `span-${index}`,
          text: line,
          marks: []
        }
      ],
      markDefs: []
    }));
}

function normaliseImage(url?: string | null, alt?: string | null): ImageValue | null {
  if (!url) {
    return null;
  }

  return {
    url,
    alt: alt || undefined
  };
}

const removedProductTitles = new Set(["cemipatch hb100", "cemi monotop"]);

function isRemovedProductContent(value?: string | null) {
  const normalized = value?.trim().toLowerCase() || "";

  return [...removedProductTitles].some(
    (title) => normalized === title || normalized.startsWith(`${title} `)
  );
}

function createFallbackData(): SiteData {
  return {
    settings: {
      companyName: demoContent.company.name,
      shortName: demoContent.company.shortName,
      tagline: demoContent.company.tagline,
      logo: normaliseImage("/brand/cemimax-logo.jpg", "Cemimax logo"),
      companyDescription: textToPortableText(demoContent.company.description),
      email: demoContent.company.email,
      phone: demoContent.company.phone,
      whatsapp: demoContent.company.whatsapp,
      address: textToPortableText(demoContent.company.address),
      socialLinks: [],
      seo: {}
    },
    home: {
      seo: {},
      eyebrow: demoContent.home.eyebrow,
      heroTitle: demoContent.home.heroTitle,
      heroSubtitle: textToPortableText(demoContent.home.heroDescription),
      heroBackgroundImage: null,
      heroVisual: normaliseImage("/hero-flooring-system.svg", "Illustrated Cemimax flooring preparation system"),
      heroCtas: [
        { label: "Contact Us", href: "/contact", style: "primary" },
        { label: "View Products", href: "/products", style: "secondary" }
      ],
      benefits: demoContent.home.benefits.map((item, index) => ({
        title: item.title,
        body: textToPortableText(item.description),
        iconKey: ["clock", "shield", "bolt"][index] || "check"
      })),
      whyTitle: demoContent.home.whyTitle,
      whyDescription: textToPortableText(demoContent.home.whyDescription),
      whyItems: demoContent.home.whyItems.map((item, index) => ({
        title: item.title,
        body: textToPortableText(item.copy),
        iconKey: ["layers", "check", "hammer"][index] || "check"
      })),
      categoriesTitle: demoContent.home.categoriesTitle,
      categoriesDescription: textToPortableText(demoContent.home.categoriesDescription),
      applicationsTitle: demoContent.home.applicationsTitle,
      applicationsDescription: textToPortableText(demoContent.home.applicationsDescription),
      projectsTitle: demoContent.home.projectsTitle,
      projectsDescription: textToPortableText(demoContent.home.projectsDescription),
      supportItems: demoContent.home.supportItems,
      ctaBanner: {
        eyebrow: "Need project support?",
        title: demoContent.home.ctaTitle,
        description: textToPortableText(demoContent.home.ctaDescription),
        primaryCta: { label: "Contact Us", href: "/contact", style: "primary" },
        secondaryCta: { label: "View Products", href: "/products", style: "secondary" }
      },
      testimonials: []
    },
    productsPage: {
      seo: {},
      eyebrow: demoContent.productsPage.eyebrow,
      title: demoContent.productsPage.title,
      description: textToPortableText(demoContent.productsPage.description),
      categoriesIntroTitle: demoContent.productsPage.categoriesIntroTitle,
      categoriesIntroDescription: textToPortableText(demoContent.productsPage.categoriesIntroDescription),
      ctaBanner: {
        eyebrow: "Need project support?",
        title: demoContent.productsPage.ctaTitle,
        description: textToPortableText(demoContent.productsPage.ctaDescription),
        primaryCta: { label: "Contact Us", href: "/contact", style: "primary" },
        secondaryCta: { label: "View Applications", href: "/applications", style: "secondary" }
      }
    },
    applicationsPage: {
      seo: {},
      eyebrow: demoContent.applicationsPage.eyebrow,
      title: demoContent.applicationsPage.title,
      description: textToPortableText(demoContent.applicationsPage.description),
      ctaBanner: {
        eyebrow: "Need project support?",
        title: demoContent.applicationsPage.ctaTitle,
        description: textToPortableText(demoContent.applicationsPage.ctaDescription),
        primaryCta: { label: "Contact Us", href: "/contact", style: "primary" },
        secondaryCta: { label: "View Products", href: "/products", style: "secondary" }
      }
    },
    projectsPage: {
      seo: {},
      eyebrow: demoContent.projectsPage.eyebrow,
      title: demoContent.projectsPage.title,
      description: textToPortableText(demoContent.projectsPage.description),
      ctaBanner: {
        eyebrow: "Need project support?",
        title: demoContent.projectsPage.ctaTitle,
        description: textToPortableText(demoContent.projectsPage.ctaDescription),
        primaryCta: { label: "Contact Us", href: "/contact", style: "primary" },
        secondaryCta: { label: "View Products", href: "/products", style: "secondary" }
      }
    },
    blogPage: {
      seo: {},
      eyebrow: demoContent.blogPage.eyebrow,
      title: demoContent.blogPage.title,
      description: textToPortableText(demoContent.blogPage.description)
    },
    downloadsPage: {
      seo: {},
      eyebrow: "Downloads",
      title: "Technical documents, brochures, and support files",
      description: textToPortableText(
        "This page is ready for TDS, SDS, brochures, and other project files once Sanity is connected."
      )
    },
    contactPage: {
      seo: {},
      eyebrow: demoContent.contactPage.eyebrow,
      title: demoContent.contactPage.title,
      description: textToPortableText(demoContent.contactPage.description),
      sidebarTitle: demoContent.contactPage.sidebarTitle,
      sidebarNoteTitle: demoContent.contactPage.sidebarNoteTitle,
      sidebarNoteDescription: textToPortableText(demoContent.contactPage.sidebarNoteDescription)
    },
    productCategories: productCatalogCategories.map((item) => ({
      title: item.title,
      slug: item.title.toLowerCase().replace(/[^a-z0-9]+/g, "-"),
      description: textToPortableText(item.description)
    })),
    products: productCatalogProducts.map((item) => ({
      title: item.name,
      slug: item.name.toLowerCase().replace(/[^a-z0-9]+/g, "-"),
      category: {
        title: item.category,
        slug: item.category.toLowerCase().replace(/[^a-z0-9]+/g, "-")
      },
      image: normaliseImage(item.image, item.name),
      shortDescription: textToPortableText(item.description),
      applicationUse: textToPortableText(item.application),
      specifications: textToPortableText(item.specifications),
      highlights: item.highlights,
      downloads: item.downloads.map((download) => ({
        label: download.label,
        fileUrl: download.fileUrl
      }))
    })),
    applications: demoContent.applications.map((item) => ({
      title: item.title,
      slug: item.title.toLowerCase().replace(/[^a-z0-9]+/g, "-"),
      iconKey: item.icon,
      description: textToPortableText(item.description),
      details: item.details
    })),
    projects: demoContent.projects.map((item) => ({
      title: item.name,
      slug: item.name.toLowerCase().replace(/[^a-z0-9]+/g, "-"),
      location: item.location,
      sector: item.sector,
      problem: textToPortableText(item.problem),
      solution: textToPortableText(item.solution),
      result: textToPortableText(item.result),
      beforeImage: normaliseImage(item.beforeImage, `${item.name} before`),
      afterImage: normaliseImage(item.afterImage, `${item.name} after`)
    })),
    blogPosts: [],
    downloads: productCatalogDownloads.map((item) => ({
      title: item.title,
      slug: item.title.toLowerCase().replace(/[^a-z0-9]+/g, "-"),
      category: item.category,
      description: textToPortableText(item.description),
      fileUrl: item.fileUrl,
      relatedProductTitle: item.relatedProductTitle || null,
      seo: {}
    }))
  };
}

export function portableTextToPlainText(value?: PortableTextValue): string {
  if (!value?.length) {
    return "";
  }

  return value
    .map((block) =>
      block.children
        ?.map((child) => child.text || "")
        .join("") || ""
    )
    .filter(Boolean)
    .join(" ");
}

export async function getSiteData(): Promise<SiteData> {
  noStore();

  const fallbackData = createFallbackData();

  if (!sanityReadClient) {
    return fallbackData;
  }

  try {
    const result = await sanityReadClient.fetch<Partial<SiteData>>(siteDataQuery);

    if (!result?.settings || !result?.home) {
      return fallbackData;
    }

    return {
      ...fallbackData,
      ...result,
      settings: result.settings ?? fallbackData.settings,
      home: result.home ?? fallbackData.home,
      productsPage: result.productsPage ?? fallbackData.productsPage,
      applicationsPage: result.applicationsPage ?? fallbackData.applicationsPage,
      projectsPage: result.projectsPage ?? fallbackData.projectsPage,
      blogPage: result.blogPage ?? fallbackData.blogPage,
      downloadsPage: result.downloadsPage ?? fallbackData.downloadsPage,
      contactPage: result.contactPage ?? fallbackData.contactPage,
      productCategories: result.productCategories?.length ? result.productCategories : fallbackData.productCategories,
      products: result.products?.length
        ? result.products.filter((product) => !isRemovedProductContent(product.title))
        : fallbackData.products,
      applications: result.applications?.length ? result.applications : fallbackData.applications,
      projects: result.projects?.length ? result.projects : fallbackData.projects,
      blogPosts: result.blogPosts?.length ? result.blogPosts : fallbackData.blogPosts,
      downloads: result.downloads?.length
        ? result.downloads.filter(
            (download) =>
              !isRemovedProductContent(download.relatedProductTitle) &&
              !isRemovedProductContent(download.title)
          )
        : fallbackData.downloads
    };
  } catch (error) {
    return fallbackData;
  }
}
