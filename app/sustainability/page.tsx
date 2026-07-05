import type { Metadata } from "next";
import Image from "next/image";
import { Globe2, ShieldCheck } from "lucide-react";

import { FadeIn } from "@/components/fade-in";
import { SectionHeading } from "@/components/section-heading";
import { buildPageMetadata } from "@/lib/metadata";

const certifications = [
  {
    title: "Singapore Green Label Scheme",
    logo: "/sustainability/sgbc.png",
    body:
      "Selected products within our range have been certified under the Singapore Green Label Scheme, which recognises products that meet strict environmental performance standards.",
    products: [
      {
        image: "/products/dl24.png",
        alt: "DL24 product image"
      }
    ]
  },
  {
    title: "GreenTag Certification (Australia)",
    logo: "/sustainability/greentag.png",
    body:
      "Certain Cemimax products are certified under GreenTag, an independent environmental rating system assessing materials across lifecycle impact, health, and sustainability criteria.",
    products: [
      {
        image: "/products/dp90.png",
        alt: "DP90 product image"
      },
      {
        image: "/products/ultramax-ms.png",
        alt: "Ultramax MS product image"
      }
    ]
  }
] as const;

const certificationMeaning =
  "These certifications represent reduced environmental impact across the product lifecycle, verified material safety and compliance, and independent third-party assessment. They also support sustainable building design, tender documentation, and project specification for architects, contractors, and developers, while reflecting Cemimax NZ’s long-term commitment to responsible construction materials for the New Zealand market.";

export async function generateMetadata(): Promise<Metadata> {
  return buildPageMetadata({
    title: "Sustainability & Certifications",
    description:
      "Discover Cemimax NZ sustainability commitments and recognised environmental certifications for the New Zealand construction market.",
    canonicalPath: "/sustainability",
    ogImageUrl: "/sustainability/hero-banner.png",
    ogImageAlt: "Cemimax sustainability and certifications"
  });
}

export default function SustainabilityPage() {
  return (
    <div className="space-y-24 pb-24">
      <section className="container-shell pt-8">
        <div className="relative overflow-hidden rounded-[2rem] border border-slate-200 bg-slate-950 shadow-[0_24px_70px_rgba(15,23,42,0.12)]">
          <div className="absolute inset-0">
            <Image
              src="/sustainability/hero-banner.png"
              alt="Sustainability banner"
              fill
              priority
              sizes="100vw"
              className="object-cover object-center"
            />
            <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(8,11,14,0.72),rgba(8,11,14,0.4),rgba(8,11,14,0.12))]" />
          </div>

          <div className="relative flex min-h-[320px] items-end px-6 py-8 sm:min-h-[390px] sm:px-10 lg:px-14">
            <FadeIn>
              <div className="max-w-3xl text-white">
                <h1 className="text-4xl font-semibold tracking-tight text-balance sm:text-6xl">
                  Sustainability & Certifications
                </h1>
                <p className="mt-5 max-w-2xl text-base leading-8 text-white/84 sm:text-lg">
                  Committed to supporting more sustainable construction through certified and responsible
                  material solutions.
                </p>
                <p className="mt-4 max-w-2xl text-sm leading-7 text-white/76 sm:text-base">
                  Cemimax NZ offers a range of construction materials, with selected products certified
                  under internationally recognised environmental standards.
                </p>
              </div>
            </FadeIn>
          </div>
        </div>
      </section>

      <section className="container-shell pt-6 sm:pt-8">
        <FadeIn>
          <div className="rounded-[2rem] border border-slate-200 bg-[linear-gradient(180deg,rgba(229,0,126,0.05),rgba(248,250,252,0.98))] px-6 py-8 shadow-[0_18px_46px_rgba(15,23,42,0.05)] sm:px-8 sm:py-10">
            <SectionHeading
              eyebrow="Overview"
              title="Our Commitment to Sustainable Materials"
              description={
                <div className="space-y-4 text-slate-600">
                  <p>
                    At Cemimax NZ, we are committed to supporting more sustainable construction practices
                    through responsible product development and internationally recognised environmental
                    certifications.
                  </p>
                  <p>
                    We work closely with global manufacturing partners to ensure our products meet evolving
                    environmental expectations in the construction industry.
                  </p>
                </div>
              }
            />
          </div>
        </FadeIn>
      </section>

      <section className="container-shell pt-8 sm:pt-10">
        <FadeIn>
          <SectionHeading
            eyebrow="Certifications"
            title="Recognised Environmental Certifications"
            align="center"
          />
        </FadeIn>

        <div className="mt-12 grid gap-12">
          {certifications.map((item, index) => {
            const Icon = index === 0 ? ShieldCheck : Globe2;

            return (
              <FadeIn key={item.title} delayMs={index * 90}>
                <section className="space-y-5 rounded-[1.75rem] border border-slate-200 bg-white/80 p-5 shadow-[0_12px_28px_rgba(15,23,42,0.04)] sm:p-6">
                  <div className="flex items-start gap-4">
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[#f2faf5]">
                      <Icon className="h-6 w-6 text-[#0d6b42]" />
                    </div>
                    <div>
                      <h3 className="text-2xl font-semibold text-slate-950">{item.title}</h3>
                      <p className="mt-2 max-w-3xl text-sm leading-7 text-slate-600 sm:text-base">
                        {item.body}
                      </p>
                    </div>
                  </div>

                  <div className="flex flex-wrap gap-4">
                    <div className="relative h-28 w-28 overflow-hidden rounded-[1.35rem] border border-slate-200 bg-transparent sm:h-32 sm:w-32">
                      <Image
                        src={item.logo}
                        alt={item.title}
                        fill
                        sizes="(max-width: 640px) 7rem, 8rem"
                        className="object-contain p-3"
                      />
                    </div>

                    {item.products.map((product) => (
                      <div
                        key={product.alt}
                        className="relative h-28 w-28 overflow-hidden rounded-[1.35rem] border border-slate-200 bg-transparent sm:h-32 sm:w-32"
                      >
                        <Image
                          src={product.image}
                          alt={product.alt}
                          fill
                          sizes="(max-width: 640px) 7rem, 8rem"
                          className="object-contain p-3"
                        />
                      </div>
                    ))}
                  </div>
                </section>
              </FadeIn>
            );
          })}
        </div>
      </section>

      <section className="container-shell pt-2">
        <FadeIn>
          <div className="grid gap-8 lg:grid-cols-[1.05fr_0.95fr] lg:items-center">
            <div>
              <SectionHeading
                eyebrow="Why it matters"
                title="What These Certifications Mean"
                description={<p className="text-slate-600">{certificationMeaning}</p>}
              />
            </div>

            <div className="flex justify-center lg:justify-end">
              <div className="relative aspect-[4/5] w-full max-w-[300px] overflow-hidden rounded-[2rem] bg-transparent">
                <Image
                  src="/sustainability/environment-transparent.png"
                  alt="Environmental responsibility visual"
                  fill
                  sizes="(max-width: 1024px) 100vw, 300px"
                  className="object-contain object-center"
                />
              </div>
            </div>
          </div>
        </FadeIn>
      </section>
    </div>
  );
}
