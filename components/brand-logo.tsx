import Image from "next/image";

import { cn } from "@/lib/utils";

type BrandLogoProps = {
  alt?: string;
  logo?: {
    url?: string | null;
    alt?: string;
  } | null;
  priority?: boolean;
  variant?: "navbar" | "footer";
};

const fallbackLogo = {
  url: "/brand/cemimax-logo.jpg",
  alt: "Cemimax logo"
};

export function BrandLogo({
  alt,
  logo,
  priority = false,
  variant = "footer"
}: BrandLogoProps) {
  const src = logo?.url || fallbackLogo.url;
  const resolvedAlt = alt || logo?.alt || fallbackLogo.alt;

  if (variant === "navbar") {
    return (
      <span className="inline-flex rounded-2xl bg-white/95 px-3 py-2 shadow-sm ring-1 ring-white/40">
        <Image
          src={src}
          alt={resolvedAlt}
          width={412}
          height={142}
          priority={priority}
          className="h-auto w-[132px] sm:w-[160px]"
        />
      </span>
    );
  }

  return (
    <Image
      src={src}
      alt={resolvedAlt}
      width={412}
      height={142}
      priority={priority}
      className={cn("h-auto w-[196px] sm:w-[232px]")}
    />
  );
}
