import Image from "next/image";
import type { Metadata } from "next";

import { FadeIn } from "@/components/fade-in";
import { getSiteData } from "@/lib/content";
import { buildPageMetadata } from "@/lib/metadata";

const projectShowcase = [
  {
    title: "BMW Rushcutters Bay",
    location: "Australia",
    image: "/projects/bmw-rushcutters-bay.jpg"
  },
  {
    title: "Kiwi Bank, Customs Street",
    location: "Auckland, NZ",
    image: "/projects/kiwi-bank-customs-street-auckland.jpg"
  },
  {
    title: "Adidas, Sylvia Park",
    location: "Auckland, NZ",
    image: "/projects/adidas-sylvia-park-auckland.jpg"
  },
  {
    title: "Auckland Airport",
    location: "Auckland, NZ",
    image: "/projects/auckland-airport-auckland.jpg"
  },
  {
    title: "The University of Auckland",
    location: "Auckland, NZ",
    image: "/projects/university-of-auckland.jpg"
  },
  {
    title: "Crown Casino, Barangaroo",
    location: "Australia",
    image: "/projects/crown-casino-barangaroo.jpg"
  },
  {
    title: "Republic Canberra",
    location: "Australia",
    image: "/projects/republic-canberra.jpg"
  },
  {
    title: "Amazon Australia",
    location: "Australia",
    image: "/projects/amazon-australia.jpg"
  },
  {
    title: "Concert Hall, Sydney Opera House",
    location: "Australia",
    image: "/projects/concert-hall-sydney-opera-house.jpg"
  },
  {
    title: "Google HQ, Sydney",
    location: "Australia",
    image: "/projects/google-hq-sydney.jpg"
  },
  {
    title: "Surry Hills High School",
    location: "Sydney, Australia",
    image: "/projects/surry-hills-high-school.jpg"
  },
  {
    title: "King & Phillip",
    location: "Australia",
    image: "/projects/king-phillip-australia.jpg"
  },
  {
    title: "Taronga Zoo",
    location: "Australia",
    image: "/projects/taronga-zoo-australia.jpg"
  }
] as const;

export async function generateMetadata(): Promise<Metadata> {
  const content = await getSiteData();
  const description =
    content.projectsPage.seo.description ||
    "Explore Cemimax New Zealand project case studies with before and after layouts, problem summaries, and flooring system solutions.";

  return buildPageMetadata({
    title: content.projectsPage.seo.title || "Projects",
    description,
    canonicalPath: "/projects",
    ogImageUrl: content.projectsPage.seo.ogImageUrl,
    ogImageAlt: content.projectsPage.seo.ogImageAlt || "Cemimax New Zealand projects"
  });
}

export default function ProjectsPage() {
  return (
    <div className="space-y-16 pb-20">
      <section className="container-shell pt-8">
        <FadeIn>
          <div className="relative overflow-hidden rounded-[2rem] border border-slate-200 bg-slate-950 shadow-[0_24px_70px_rgba(15,23,42,0.12)]">
            <div className="absolute inset-0">
              <Image
                src="/projects/projects-banner.png"
                alt="Cemimax projects banner"
                fill
                priority
                sizes="100vw"
                className="object-cover object-center"
              />
              <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(12,8,14,0.72),rgba(12,8,14,0.44),rgba(12,8,14,0.18))]" />
            </div>
            <div className="relative flex min-h-[320px] items-end px-6 py-8 sm:min-h-[380px] sm:px-10 lg:px-14">
              <div className="max-w-3xl text-white">
                <h1 className="text-4xl font-semibold tracking-tight text-balance sm:text-6xl">
                  New Zealand-focused flooring case studies and project snapshots
                </h1>
                <p className="mt-5 max-w-2xl text-base leading-8 text-white/84 sm:text-lg">
                  These case studies show the kinds of substrate issues Cemimax systems can help solve, from
                  moisture-sensitive renewals to crack-resistant smoothing over timber.
                </p>
              </div>
            </div>
          </div>
        </FadeIn>
      </section>

      <section className="container-shell pt-4">
        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {projectShowcase.map((project, index) => (
            <FadeIn key={project.title} delayMs={index * 45}>
              <article className="overflow-hidden rounded-[1.35rem] border border-slate-200 bg-white shadow-[0_14px_28px_rgba(15,23,42,0.06)]">
                <div className="relative aspect-[1.25/1] overflow-hidden bg-slate-100">
                  <Image
                    src={project.image}
                    alt={`${project.title} project image`}
                    fill
                    sizes="(min-width: 1280px) 33vw, (min-width: 768px) 50vw, 100vw"
                    className="object-cover object-center transition duration-500 hover:scale-[1.02]"
                  />
                </div>
                <div className="p-3.5 sm:p-4">
                  <h2 className="text-base font-semibold tracking-tight text-slate-950 sm:text-lg">
                    {project.title}
                  </h2>
                  <p className="mt-1 text-xs leading-5 text-slate-500 sm:text-sm">{project.location}</p>
                </div>
              </article>
            </FadeIn>
          ))}
        </div>
      </section>
    </div>
  );
}
