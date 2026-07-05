import type { Metadata } from "next";

import { CtaBanner } from "@/components/cta-banner";
import { FadeIn } from "@/components/fade-in";
import { PageHero } from "@/components/page-hero";
import { RichText } from "@/components/rich-text";
import { getSiteData } from "@/lib/content";
import { applicationIconMap } from "@/data/applications";
import { buildPageMetadata } from "@/lib/metadata";

export async function generateMetadata(): Promise<Metadata> {
  const content = await getSiteData();
  const description =
    content.applicationsPage.seo.description ||
    "See where Cemimax flooring preparation systems are used across residential, commercial, industrial, and renovation projects in New Zealand.";

  return buildPageMetadata({
    title: content.applicationsPage.seo.title || "Applications",
    description,
    canonicalPath: "/applications",
    ogImageUrl: content.applicationsPage.seo.ogImageUrl,
    ogImageAlt: content.applicationsPage.seo.ogImageAlt || "Cemimax application areas"
  });
}

export default async function ApplicationsPage() {
  const content = await getSiteData();

  return (
    <>
      <PageHero
        eyebrow={content.applicationsPage.eyebrow}
        title={content.applicationsPage.title}
        description={<RichText value={content.applicationsPage.description} variant="hero" />}
        ctas={[
          { label: "Talk to Cemimax", href: "/contact", style: "accent" },
          { label: "View Products", href: "/products", style: "secondary" }
        ]}
      />

      <section className="container-shell py-20">
        <div className="grid gap-6 lg:grid-cols-2">
          {content.applications.map((application, index) => {
            const Icon = applicationIconMap[application.iconKey] || applicationIconMap.Building2;

            return (
              <FadeIn key={application.title} delayMs={index * 90}>
                <article className="card h-full p-8">
                  <div className="flex items-center gap-4">
                    <div className="rounded-2xl bg-accent-soft p-4 text-accent">
                      <Icon className="h-8 w-8" />
                    </div>
                    <div>
                      <p className="text-sm font-semibold uppercase tracking-[0.2em] text-slate-500">
                        Use case
                      </p>
                      <h2 className="mt-1 text-2xl font-semibold text-slate-950">
                        {application.title}
                      </h2>
                    </div>
                  </div>
                  <RichText value={application.description} className="mt-5" />
                  <div className="mt-6 grid gap-3">
                    {application.details.map((detail) => (
                      <div
                        key={detail}
                        className="rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-700"
                      >
                        {detail}
                      </div>
                    ))}
                  </div>
                </article>
              </FadeIn>
            );
          })}
        </div>
      </section>

      <CtaBanner
        eyebrow={content.applicationsPage.ctaBanner.eyebrow}
        title={content.applicationsPage.ctaBanner.title}
        description={<RichText value={content.applicationsPage.ctaBanner.description} variant="dark" />}
        primaryCta={content.applicationsPage.ctaBanner.primaryCta}
        secondaryCta={content.applicationsPage.ctaBanner.secondaryCta}
      />
    </>
  );
}
