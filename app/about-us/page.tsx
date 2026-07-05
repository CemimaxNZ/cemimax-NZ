import type { Metadata } from "next";
import Image from "next/image";
import {
  Award,
  Building2,
  CheckCircle2,
  Clock3,
  Factory,
  Layers3,
  MapPinned,
  ShieldCheck,
  Sparkles,
  Users2
} from "lucide-react";

import { FadeIn } from "@/components/fade-in";
import { SectionHeading } from "@/components/section-heading";
import { buildPageMetadata } from "@/lib/metadata";

const whyChooseUs = [
  {
    icon: ShieldCheck,
    title: "Reliable systems",
    body:
      "We focus on products that perform consistently on New Zealand sites, from substrate preparation through to decorative finishes."
  },
  {
    icon: Clock3,
    title: "Fast-moving projects",
    body:
      "Our range is selected to help contractors keep programmes on track, reduce waiting time, and hand over with confidence."
  },
  {
    icon: Layers3,
    title: "Complete range",
    body:
      "From primers and levelers to repair mortars, adhesives, tiling systems and specialty finishes, the range is built to work together."
  },
  {
    icon: Users2,
    title: "Contractor-friendly support",
    body:
      "Clear product information, practical guidance, and easy access to technical documents make project selection much simpler."
  }
] as const;

const missionPillars = [
  "Support New Zealand flooring contractors with dependable product systems.",
  "Make product selection and specification easier on busy projects.",
  "Help deliver cleaner installs, faster turnaround, and more consistent results."
] as const;

const visionPoints = [
  "Be the first name New Zealand contractors think of for flooring preparation and finishing systems.",
  "Earn trust through quality, clear documentation, and responsive support.",
  "Keep building a practical range that reflects the way real sites work in New Zealand."
] as const;

export async function generateMetadata(): Promise<Metadata> {
  return buildPageMetadata({
    title: "About Us | Cemimax New Zealand",
    description:
      "Learn more about Cemimax New Zealand, why contractors choose us, and our mission and vision for the New Zealand flooring market.",
    canonicalPath: "/about-us",
    ogImageUrl: "/about-us/hero-flooring.png",
    ogImageAlt: "Cemimax New Zealand about us"
  });
}

export default function AboutUsPage() {
  return (
    <div className="space-y-20 pb-20">
      <section className="container-shell pt-8">
        <div className="relative overflow-hidden rounded-[2rem] border border-slate-200 bg-slate-950 shadow-[0_24px_70px_rgba(15,23,42,0.12)]">
          <div className="absolute inset-0">
            <Image
              src="/about-us/hero-flooring.png"
              alt="Modern timber flooring interior"
              fill
              priority
              className="object-cover object-center"
            />
            <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(12,8,14,0.82),rgba(12,8,14,0.45),rgba(12,8,14,0.2))]" />
          </div>
          <div className="relative flex min-h-[320px] items-end px-6 py-8 sm:min-h-[380px] sm:px-10 lg:px-14">
            <FadeIn>
              <div className="max-w-3xl text-white">
                <h1 className="mt-6 text-4xl font-semibold tracking-tight text-balance sm:text-6xl">
                  Flooring systems built for New Zealand projects
                </h1>
                <p className="mt-5 max-w-2xl text-base leading-8 text-white/82 sm:text-lg">
                  Cemimax New Zealand supplies professional flooring preparation and finishing systems for
                  contractors, builders, commercial fit-out teams, and project managers who need reliable
                  results on real sites.
                </p>
              </div>
            </FadeIn>
          </div>
        </div>
      </section>

      <section className="container-shell pt-4">
        <div className="grid gap-10 lg:grid-cols-[1.08fr_0.92fr] lg:items-center">
          <FadeIn>
            <SectionHeading
              eyebrow="About us"
              title="A practical partner for flooring and construction teams"
              description={
                <div className="space-y-4 text-slate-600">
                  <p>
                    Cemimax is focused on the everyday needs of New Zealand sites: changing conditions,
                    tight deadlines, and the need to deliver a clean finish the first time.
                  </p>
                  <p>
                    Our range covers self-leveling compounds, primers, moisture retarder systems, patching
                    mortars, adhesives, tiling products and decorative finishes, giving contractors one
                    reliable source for substrate preparation and flooring installation.
                  </p>
                </div>
              }
            />
            <div className="mt-8 grid gap-4 sm:grid-cols-3">
              {[
                { icon: MapPinned, title: "New Zealand focus", body: "Built for local projects and local expectations." },
                { icon: Factory, title: "Commercial-ready", body: "Suited to builders, fit-out teams and flooring crews." },
                { icon: Award, title: "Specification friendly", body: "Clear documents and product information." }
              ].map((item) => {
                const Icon = item.icon;

                return (
                  <div
                    key={item.title}
                    className="rounded-[1.5rem] border border-slate-200 bg-white p-5 shadow-[0_16px_36px_rgba(15,23,42,0.06)]"
                  >
                    <Icon className="h-5 w-5 text-accent" />
                    <h3 className="mt-3 text-base font-semibold text-slate-950">{item.title}</h3>
                    <p className="mt-2 text-sm leading-6 text-slate-600">{item.body}</p>
                  </div>
                );
              })}
            </div>
          </FadeIn>

          <FadeIn delayMs={120}>
            <div className="overflow-hidden rounded-[2rem] border border-slate-200 bg-white shadow-[0_20px_48px_rgba(15,23,42,0.1)]">
              <div className="relative aspect-[4/3]">
                <Image
                  src="/about-us/brand-strip.png"
                  alt="Cemimax flooring branding interior"
                  fill
                  className="object-cover object-center"
                />
                <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(12,8,14,0.1),rgba(12,8,14,0.28))]" />
                <div className="absolute bottom-0 left-0 right-0 p-6 text-white">
                  <span className="eyebrow border-white/12 bg-white/92 text-accent">New Zealand ready</span>
                  <p className="mt-3 max-w-lg text-sm leading-6 text-white/88">
                    Designed to support contractors who need dependable preparation, bonding, and finishing
                    systems across a wide range of flooring jobs.
                  </p>
                </div>
              </div>
            </div>
          </FadeIn>
        </div>
      </section>

      <section className="bg-[#f7f4f7] py-16 sm:py-20">
        <div className="container-shell">
          <FadeIn>
            <SectionHeading
              eyebrow="Why choose us"
              title="Why New Zealand contractors choose Cemimax"
              description="Our products are selected to make site work more predictable, more efficient, and easier to hand over."
              align="center"
            />
          </FadeIn>

          <div className="mt-10 grid gap-6 md:grid-cols-2 xl:grid-cols-4">
            {whyChooseUs.map((item, index) => {
              const Icon = item.icon;

              return (
                <FadeIn key={item.title} delayMs={index * 70}>
                  <div className="h-full rounded-[1.75rem] border border-slate-200 bg-white p-7 shadow-[0_18px_40px_rgba(15,23,42,0.08)]">
                    <Icon className="h-10 w-10 text-accent" />
                    <h3 className="mt-4 text-xl font-semibold text-slate-950">{item.title}</h3>
                    <p className="mt-3 text-sm leading-7 text-slate-600">{item.body}</p>
                  </div>
                </FadeIn>
              );
            })}
          </div>
        </div>
      </section>

      <section className="container-shell">
        <div className="grid gap-10 lg:grid-cols-[0.95fr_1.05fr] lg:items-stretch">
          <FadeIn>
            <div className="relative overflow-hidden rounded-[2rem] border border-[#E5007E]/15 bg-[#18141b] p-7 text-white shadow-[0_24px_70px_rgba(15,23,42,0.14)] sm:p-10">
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(229,0,126,0.25),transparent_30%),linear-gradient(180deg,rgba(255,255,255,0.02),rgba(255,255,255,0))]" />
              <div className="relative">
                <span className="eyebrow border-white/12 bg-white/90 text-accent">Our Mission</span>
                <h2 className="mt-4 text-3xl font-semibold tracking-tight sm:text-4xl">
                  To help New Zealand projects move from preparation to finish with confidence
                </h2>
                <p className="mt-4 max-w-2xl text-white/76">
                  We want every Cemimax product to make life easier on site: simple to apply, reliable in
                  performance, and clear in how it should be used.
                </p>

                <div className="mt-8 grid gap-4">
                  {missionPillars.map((item) => (
                    <div key={item} className="rounded-[1.2rem] border border-white/10 bg-white/6 p-4 backdrop-blur">
                      <div className="flex items-start gap-3">
                        <CheckCircle2 className="mt-0.5 h-5 w-5 flex-none text-[#F2A4CA]" />
                        <p className="text-sm leading-7 text-white/82">{item}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </FadeIn>

          <FadeIn delayMs={100}>
            <div className="grid h-full gap-6">
              <div className="rounded-[2rem] border border-slate-200 bg-white p-7 shadow-[0_18px_40px_rgba(15,23,42,0.08)] sm:p-8">
                <SectionHeading
                  eyebrow="Our Vision"
                  title="To be the trusted flooring systems partner in New Zealand"
                  description={
                    <div className="space-y-4 text-slate-600">
                      <p>
                        Cemimax aims to be known for practical product performance, strong technical support,
                        and a range that fits how contractors actually work.
                      </p>
                      <p>
                        We see a future where flooring teams can source preparation, bonding, and finishing
                        products from one dependable brand and move through each project with less friction.
                      </p>
                    </div>
                  }
                />
              </div>

              <div className="rounded-[2rem] border border-slate-200 bg-[#f9fafb] p-7 shadow-[0_18px_40px_rgba(15,23,42,0.05)]">
                <div className="flex items-center gap-3">
                  <Sparkles className="h-6 w-6 text-accent" />
                  <p className="text-sm font-semibold uppercase tracking-[0.22em] text-slate-950">
                    What this means for your projects
                  </p>
                </div>
                <div className="mt-5 grid gap-4">
                  {visionPoints.map((item) => (
                    <div key={item} className="flex gap-3 rounded-[1.15rem] bg-white p-4">
                      <Building2 className="mt-0.5 h-5 w-5 flex-none text-accent" />
                      <p className="text-sm leading-7 text-slate-600">{item}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </FadeIn>
        </div>
      </section>
    </div>
  );
}
