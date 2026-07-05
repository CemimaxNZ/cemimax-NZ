import type { Metadata } from "next";

import { siteConfig } from "@/lib/site";
import { absoluteUrl } from "@/lib/utils";

type BuildPageMetadataOptions = {
  title: string;
  description: string;
  canonicalPath: string;
  ogImageUrl?: string | null;
  ogImageAlt?: string | null;
};

function toCanonicalUrl(path: string) {
  return path === "/" ? siteConfig.url : absoluteUrl(path);
}

export function buildPageMetadata({
  title,
  description,
  canonicalPath,
  ogImageUrl,
  ogImageAlt
}: BuildPageMetadataOptions): Metadata {
  const canonical = toCanonicalUrl(canonicalPath);
  const resolvedTitle = title || siteConfig.title;
  const resolvedDescription = description || siteConfig.description;
  const resolvedOgImage = ogImageUrl || absoluteUrl(siteConfig.ogImage);

  return {
    title: resolvedTitle,
    description: resolvedDescription,
    alternates: {
      canonical
    },
    openGraph: {
      title: resolvedTitle,
      description: resolvedDescription,
      url: canonical,
      images: [
        {
          url: resolvedOgImage,
          alt: ogImageAlt || resolvedTitle
        }
      ]
    },
    twitter: {
      card: "summary_large_image",
      title: resolvedTitle,
      description: resolvedDescription,
      images: [resolvedOgImage]
    }
  };
}
