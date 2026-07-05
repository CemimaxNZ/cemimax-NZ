import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

import { FadeIn } from "@/components/fade-in";
import { RichText } from "@/components/rich-text";
import { getSiteData, portableTextToPlainText } from "@/lib/content";
import { buildPageMetadata } from "@/lib/metadata";

export async function generateMetadata(): Promise<Metadata> {
  const content = await getSiteData();
  const description =
    content.downloadsPage.seo.description ||
    portableTextToPlainText(content.downloadsPage.description) ||
    "Download Cemimax technical documents, brochures, and support files.";

  return buildPageMetadata({
    title: content.downloadsPage.seo.title || "Downloads",
    description,
    canonicalPath: "/downloads",
    ogImageUrl: content.downloadsPage.seo.ogImageUrl,
    ogImageAlt: content.downloadsPage.seo.ogImageAlt || "Cemimax downloads"
  });
}

export default async function DownloadsPage() {
  const content = await getSiteData();
  const tdsDownloads = content.downloads.filter((item) => item.category === "TDS");
  const sdsDownloads = content.downloads.filter((item) => item.category === "SDS");
  const bpirDownloads = content.downloads.filter((item) => item.category === "BPIR");
  const brochureDownloads = content.downloads.filter((item) => item.category === "Brochure");
  const brochureFileUrl =
    brochureDownloads[0]?.fileUrl || "/downloads/brochures/cemimax-brochure-2026-nz.pdf";
  type OverviewCard = {
    title: string;
    description: string;
    href: string;
    external: boolean;
  };

  const overviewCards: OverviewCard[] = [
    {
      title: "TDS",
      description: "Technical data sheets for flooring systems, primers, leveling compounds, and patching products.",
      href: "#tds",
      external: false
    },
    {
      title: "SDS",
      description: "Safety data sheets for site handling, storage, and product safety reference.",
      href: "#sds",
      external: false
    },
    {
      title: "BPIR",
      description: "Building product information records for compliant documentation and project submissions.",
      href: "#bpir",
      external: false
    },
    {
      title: "Brochure",
      description: "Download the latest Cemimax New Zealand brochure with the full product overview.",
      href: brochureFileUrl,
      external: true
    }
  ];
  const documentSections = [
    {
      id: "tds",
      title: "Technical Data Sheets",
      items: tdsDownloads,
      emptyMessage: "TDS files will be added here as they are published."
    },
    {
      id: "sds",
      title: "Safety Data Sheets",
      items: sdsDownloads,
      emptyMessage: "SDS files will be added here shortly."
    },
    {
      id: "bpir",
      title: "BPIR Documents",
      items: bpirDownloads,
      emptyMessage: "BPIR files will be added here as they are published."
    }
  ] as const;

  return (
    <>
      <section className="relative isolate overflow-hidden">
        <div className="absolute inset-0">
          <Image
            src="/downloads/hero/downloads-hero.png"
            alt="Cemimax downloads"
            fill
            priority
            className="object-cover object-center"
          />
          <div className="absolute inset-0 bg-slate-950/30" />
        </div>
        <div className="container-shell relative flex min-h-[320px] items-end py-16 sm:min-h-[360px] lg:min-h-[420px]">
          <FadeIn>
            <div className="max-w-3xl">
              <h1 className="text-4xl font-bold tracking-tight text-white sm:text-5xl lg:text-6xl">
                {content.downloadsPage.title}
              </h1>
            </div>
          </FadeIn>
        </div>
      </section>

      <section className="container-shell py-14 sm:py-16">
        <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-4">
          {overviewCards.map((card, index) => {
            const sharedClasses =
              "group flex h-full flex-col justify-between rounded-[28px] border border-slate-200 bg-white p-6 shadow-[0_22px_60px_rgba(15,23,42,0.08)] transition duration-300 hover:-translate-y-1 hover:border-[#E5007E] hover:shadow-[0_28px_70px_rgba(229,0,126,0.18)]";

            const contentBlock = (
              <>
                <div>
                  <p className="text-lg font-bold uppercase tracking-[0.26em] text-[#E5007E] sm:text-xl">
                    {card.title}
                  </p>
                  <p className="mt-4 text-base leading-7 text-slate-600">{card.description}</p>
                </div>
                <span className="mt-8 inline-flex items-center text-sm font-bold uppercase tracking-[0.18em] text-slate-900 transition group-hover:text-[#E5007E]">
                  {card.external ? "Download now" : "View documents"}
                </span>
              </>
            );

            return (
              <FadeIn key={card.title} delayMs={index * 80}>
                {card.external ? (
                  <a
                    href={card.href}
                    target="_blank"
                    rel="noreferrer"
                    className={sharedClasses}
                  >
                    {contentBlock}
                  </a>
                ) : (
                  <Link href={card.href} className={sharedClasses}>
                    {contentBlock}
                  </Link>
                )}
              </FadeIn>
            );
          })}
        </div>
      </section>

      <section className="container-shell pb-16 sm:pb-20">
        <div className="space-y-8">
          {documentSections.map((section, sectionIndex) => (
            <FadeIn key={section.id} delayMs={sectionIndex * 80}>
              <section
                id={section.id}
                className="scroll-mt-28 rounded-[30px] border border-slate-200 bg-white p-6 shadow-[0_22px_60px_rgba(15,23,42,0.08)] sm:p-8 lg:p-10"
              >
                <div className="flex flex-col gap-4 border-b border-slate-200 pb-6 sm:flex-row sm:items-end sm:justify-between">
                  <div>
                    <p className="text-sm font-bold uppercase tracking-[0.24em] text-[#E5007E]">
                      {section.id}
                    </p>
                    <h2 className="mt-3 text-3xl font-bold tracking-tight text-slate-950">
                      {section.title}
                    </h2>
                  </div>
                </div>

                {section.items.length ? (
                  <div className="mt-8 grid gap-5 lg:grid-cols-2">
                    {section.items.map((item, itemIndex) => (
                      <FadeIn key={item.slug || item.title} delayMs={itemIndex * 60}>
                        <article className="flex h-full flex-col rounded-[24px] border border-slate-200 bg-slate-50 p-6">
                          <p className="text-xs font-bold uppercase tracking-[0.22em] text-slate-500">
                            {item.category || "Download"}
                          </p>
                          <h3 className="mt-3 text-2xl font-bold text-slate-950">{item.title}</h3>
                          <RichText value={item.description} variant="compact" className="mt-3" />
                          {item.relatedProductTitle ? (
                            <p className="mt-4 text-sm font-medium text-slate-500">
                              Related product: {item.relatedProductTitle}
                            </p>
                          ) : null}
                          {item.fileUrl ? (
                            <a
                              href={item.fileUrl}
                              target="_blank"
                              rel="noreferrer"
                              className="button-base button-accent mt-6 self-start"
                            >
                              Download PDF
                            </a>
                          ) : null}
                        </article>
                      </FadeIn>
                    ))}
                  </div>
                ) : (
                  <div className="mt-8 rounded-[24px] border border-dashed border-slate-300 bg-slate-50 p-6 text-base leading-7 text-slate-600">
                    {section.emptyMessage}
                  </div>
                )}
              </section>
            </FadeIn>
          ))}

          <FadeIn delayMs={240}>
            <section
              id="brochure"
              className="scroll-mt-28 rounded-[30px] border border-slate-200 bg-slate-950 p-6 text-white shadow-[0_22px_60px_rgba(15,23,42,0.18)] sm:p-8 lg:p-10"
            >
              <p className="text-sm font-bold uppercase tracking-[0.24em] text-[#ff7ec7]">
                Brochure
              </p>
              <h2 className="mt-3 text-3xl font-bold tracking-tight">Cemimax New Zealand Brochure</h2>
              <p className="mt-4 max-w-3xl text-base leading-7 text-slate-200">
                Download the latest brochure for the complete New Zealand product range, system overview, and application guidance.
              </p>
              <a
                href={brochureFileUrl}
                target="_blank"
                rel="noreferrer"
                className="button-base mt-8 inline-flex border border-[#E5007E] bg-[#E5007E] text-white hover:bg-[#c10069]"
              >
                Download Brochure
              </a>
            </section>
          </FadeIn>
        </div>
      </section>
    </>
  );
}
