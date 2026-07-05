import type { Metadata } from "next";
import Image from "next/image";
import { Building2, Check, Factory, Hammer, Home as HomeIcon } from "lucide-react";

import { FadeIn } from "@/components/fade-in";
import { buildPageMetadata } from "@/lib/metadata";
import { getSiteData, portableTextToPlainText } from "@/lib/content";
import { siteConfig } from "@/lib/site";

const applicationIconMap = {
  "Residential flooring": HomeIcon,
  "Commercial buildings": Building2,
  "Industrial floors": Factory,
  "Renovation projects": Hammer
} as const;

export async function generateMetadata(): Promise<Metadata> {
  const content = await getSiteData();

  return buildPageMetadata({
    title: content.home.seo.title || siteConfig.title,
    description: content.home.seo.description || siteConfig.description,
    canonicalPath: "/",
    ogImageUrl: content.home.seo.ogImageUrl,
    ogImageAlt: content.home.seo.ogImageAlt || content.home.heroTitle
  });
}

export default async function HomePage() {
  const content = await getSiteData();
  const whyItems = content.home.whyItems.slice(0, 3);
  const applications = content.applications.slice(0, 4);

  return (
    <div className="space-y-16 pb-20">
      <section className="container-shell pt-8">
        <FadeIn>
          <div className="relative overflow-hidden rounded-[2rem] border border-slate-200 bg-slate-950 shadow-[0_24px_70px_rgba(15,23,42,0.12)]">
            <div className="absolute inset-0">
              <Image
                src="/home/home-banner-user.jpg"
                alt="Cemimax flooring solutions banner"
                fill
                priority
                sizes="100vw"
                className="object-cover object-center"
              />
              <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(10,10,12,0.78),rgba(10,10,12,0.45),rgba(10,10,12,0.18))]" />
            </div>

            <div className="relative flex min-h-[320px] items-end px-6 py-8 sm:min-h-[380px] sm:px-10 lg:px-14">
              <div className="max-w-3xl text-white">
                <h1 className="text-4xl font-semibold tracking-tight text-balance sm:text-6xl">
                  {content.home.heroTitle}
                </h1>
                <p className="mt-5 max-w-2xl text-base leading-8 text-white/84 sm:text-lg">
                  {portableTextToPlainText(content.home.heroSubtitle)}
                </p>
              </div>
            </div>
          </div>
        </FadeIn>
      </section>

      <section className="bg-[#fbf8fb] py-16 sm:py-20">
        <div className="container-shell">
          <div className="grid gap-10 lg:grid-cols-[0.98fr_1.02fr] lg:items-center">
            <FadeIn>
              <div className="max-w-3xl">
                <span className="inline-flex bg-[#ece7eb] px-3 py-2 text-sm font-semibold uppercase tracking-[0.08em] text-slate-950">
                  Why Choose Cemimax?
                </span>
                <h2 className="mt-6 text-3xl font-semibold tracking-tight text-slate-950 sm:text-5xl">
                  Flooring systems selected for real New Zealand job sites
                </h2>
                <p className="mt-6 text-base leading-8 text-slate-600 sm:text-lg">
                  Cemimax supports builders, flooring contractors, and commercial fit-out teams with
                  practical systems that help projects move faster and finish cleaner.
                </p>
                <p className="mt-5 text-base leading-8 text-slate-600 sm:text-lg">
                  From self-leveling compounds and primers to patching systems, tiling products, and
                  decorative finishes, the range is built around the conditions teams face every day.
                </p>

                <div className="mt-8 space-y-5">
                  {whyItems.map((item) => (
                    <div key={item.title} className="flex gap-4">
                      <Check className="mt-1 h-5 w-5 flex-none text-accent" />
                      <p className="text-base leading-8 text-slate-700">
                        <span className="font-semibold text-slate-950">{item.title}.</span>{" "}
                        {portableTextToPlainText(item.body)}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </FadeIn>

            <FadeIn delayMs={120}>
              <div className="relative mx-auto w-full max-w-[640px]">
                <div className="absolute -bottom-8 -right-8 hidden h-[82%] w-[82%] border-[18px] border-[#E5007E] lg:block" />
                <div className="relative overflow-hidden border border-slate-200 bg-white shadow-[0_20px_48px_rgba(15,23,42,0.1)]">
                  <div className="relative aspect-[1.12/0.92]">
                    <Image
                      src="/home/home-why-room.jpg"
                      alt="Modern interior flooring"
                      fill
                      sizes="(max-width: 1024px) 100vw, 48vw"
                      className="object-cover object-center"
                    />
                  </div>
                </div>
              </div>
            </FadeIn>
          </div>
        </div>
      </section>

      <section className="container-shell">
        <FadeIn>
          <div className="max-w-3xl">
            <p className="text-sm font-semibold uppercase tracking-[0.16em] text-[#E5007E]">
              Tailored Solutions for Every Project
            </p>
            <h2 className="mt-4 text-3xl font-semibold tracking-tight text-slate-950 sm:text-5xl">
              Product systems matched to the way New Zealand teams work
            </h2>
            <p className="mt-5 max-w-2xl text-base leading-8 text-slate-600 sm:text-lg">
              Whether the job is residential, commercial, industrial, or refurbishment focused, Cemimax
              offers practical options for preparation, repair, leveling, and final installation support.
            </p>
          </div>
        </FadeIn>

        <div className="mt-10 grid gap-5 md:grid-cols-2 xl:grid-cols-4">
          {applications.map((application, index) => {
            const Icon =
              applicationIconMap[application.title as keyof typeof applicationIconMap] || Building2;

            return (
              <FadeIn key={application.title} delayMs={index * 70}>
                <article className="flex h-full flex-col rounded-[1.2rem] border border-slate-200 bg-white p-6 shadow-[0_18px_40px_rgba(15,23,42,0.06)]">
                  <Icon className="h-8 w-8 text-accent" />
                  <h3 className="mt-5 text-xl font-semibold text-slate-950">{application.title}</h3>
                  <p className="mt-3 text-sm leading-7 text-slate-600">
                    {portableTextToPlainText(application.description)}
                  </p>
                  <p className="mt-4 text-sm font-medium leading-7 text-slate-700">
                    {application.details[0]}
                  </p>
                </article>
              </FadeIn>
            );
          })}
        </div>
      </section>

    </div>
  );
}
