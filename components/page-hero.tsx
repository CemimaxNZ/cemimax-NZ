import type { ReactNode } from "react";

import { ButtonLink } from "@/components/button-link";
import type { ImageValue, LinkValue } from "@/lib/content";
import { cn } from "@/lib/utils";

type PageHeroProps = {
  eyebrow: string;
  title: string;
  description: ReactNode;
  ctas?: LinkValue[];
  backgroundImage?: ImageValue | null;
};

export function PageHero({
  eyebrow,
  title,
  description,
  ctas = [],
  backgroundImage
}: PageHeroProps) {
  return (
    <section className="relative overflow-hidden bg-[#18141b] py-20 text-white sm:py-28">
      {backgroundImage?.url ? (
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: `url(${backgroundImage.url})`,
            backgroundSize: "cover",
            backgroundPosition: "center"
          }}
        />
      ) : null}
      <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(12,8,14,0.76),rgba(12,8,14,0.78))]" />
      <div className="container-shell relative text-center">
        <span className="eyebrow border-white/12 bg-white/90 text-accent">{eyebrow}</span>
        <h1 className="mx-auto mt-7 max-w-5xl text-4xl font-semibold leading-[1.02] tracking-tight text-balance sm:text-6xl">
          {title}
        </h1>
        <div className={cn("mx-auto mt-6 max-w-3xl text-lg", "text-white/82")}>{description}</div>
        {ctas.length ? (
          <div className="mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row">
            {ctas.slice(0, 2).map((cta) => (
              <ButtonLink
                key={`${cta.label}-${cta.href}`}
                href={cta.href}
                variant={cta.style ?? "accent"}
                openInNewTab={cta.openInNewTab}
              >
                {cta.label}
              </ButtonLink>
            ))}
          </div>
        ) : null}
      </div>
    </section>
  );
}
