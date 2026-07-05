import { clsx } from "clsx";

import { siteConfig } from "@/lib/site";

export function cn(...classes: Array<string | false | null | undefined>) {
  return clsx(classes);
}

export function absoluteUrl(path: string) {
  return new URL(path, siteConfig.url).toString();
}
