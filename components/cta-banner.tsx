import type { ReactNode } from "react";
import { PhoneCall, Send } from "lucide-react";

import { ButtonLink } from "@/components/button-link";
import type { LinkValue } from "@/lib/content";
import { normalizeCta } from "@/lib/cta-utils";

type CtaBannerProps = {
  title: string;
  description: ReactNode;
  eyebrow?: string;
  primaryCta?: LinkValue | null;
  secondaryCta?: LinkValue | null;
};

export function CtaBanner({
  title,
  description,
  eyebrow = "Need project support?",
  primaryCta,
  secondaryCta
}: CtaBannerProps) {
  const resolvedPrimary = normalizeCta(primaryCta, {
    label: "Contact Us",
    href: "/contact",
    style: "primary"
  });
  const resolvedSecondary = normalizeCta(secondaryCta, {
    label: "View Products",
    href: "/products",
    style: "secondary"
  });

  return (
    <section className="container-shell py-20">
      <div className="relative overflow-hidden rounded-[2rem] bg-[#18141b] px-6 py-10 text-white shadow-[0_30px_90px_rgba(15,23,42,0.2)] sm:px-10 sm:py-14">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(229,0,126,0.28),transparent_28%),linear-gradient(180deg,rgba(255,255,255,0.02),rgba(255,255,255,0))]" />
        <div className="relative grid gap-8 lg:grid-cols-[1.4fr_0.6fr] lg:items-center">
          <div>
            <span className="eyebrow border-white/12 bg-white/90 text-accent">{eyebrow}</span>
            <h2 className="mt-4 max-w-2xl text-3xl font-semibold tracking-tight text-balance sm:text-4xl">
              {title}
            </h2>
            <div className="mt-4 max-w-2xl text-white/76">{description}</div>
          </div>
          <div className="flex flex-col gap-3 sm:flex-row lg:flex-col lg:items-stretch">
            <ButtonLink
              href={resolvedPrimary.href}
              variant={resolvedPrimary.style || "primary"}
              className="w-full justify-center"
              openInNewTab={resolvedPrimary.openInNewTab}
            >
              <Send className="h-4 w-4" />
              {resolvedPrimary.label}
            </ButtonLink>
            <ButtonLink
              href={resolvedSecondary.href}
              variant={resolvedSecondary.style || "secondary"}
              className="w-full justify-center bg-white text-slate-950"
              openInNewTab={resolvedSecondary.openInNewTab}
            >
              <PhoneCall className="h-4 w-4" />
              {resolvedSecondary.label}
            </ButtonLink>
          </div>
        </div>
      </div>
    </section>
  );
}
