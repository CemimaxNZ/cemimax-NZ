import imageUrlBuilder from "@sanity/image-url";
import type { SanityImageSource } from "@sanity/image-url/lib/types/types";
import { createClient } from "next-sanity";

import { apiVersion, dataset, isSanityConfigured, projectId } from "@/sanity/env";

const clientConfig = {
  projectId,
  dataset,
  apiVersion,
  useCdn: true
};

export const sanityReadClient = isSanityConfigured
  ? createClient(clientConfig)
  : null;

export const sanityImageBuilder = isSanityConfigured
  ? imageUrlBuilder({
      projectId,
      dataset
    })
  : null;

export function urlForSanityImage(source: SanityImageSource) {
  if (!sanityImageBuilder) {
    return null;
  }

  return sanityImageBuilder.image(source);
}
