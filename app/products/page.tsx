import type { Metadata } from "next";
import Image from "next/image";

import { FadeIn } from "@/components/fade-in";
import { getSiteData, portableTextToPlainText } from "@/lib/content";
import { buildPageMetadata } from "@/lib/metadata";

function slugify(value: string) {
  return value.toLowerCase().replace(/[^a-z0-9]+/g, "-");
}

function compactText(value: string, limit = 180) {
  if (value.length <= limit) {
    return value;
  }

  return `${value.slice(0, limit).trim()}...`;
}

function downloadButtonClass(label: string) {
  if (label === "TDS") {
    return "border-[#E5007E] bg-[#E5007E] text-white hover:border-[#c10069] hover:bg-[#c10069]";
  }

  return "border-[#E7A7CB] bg-white text-[#E5007E] hover:border-[#E5007E]";
}

export async function generateMetadata(): Promise<Metadata> {
  const content = await getSiteData();
  const description =
    content.productsPage.seo.description ||
    "Explore Cemimax self-leveling compounds, repair mortars, and primers for New Zealand flooring contractors and construction companies.";

  return buildPageMetadata({
    title: content.productsPage.seo.title || "Products",
    description,
    canonicalPath: "/products",
    ogImageUrl: content.productsPage.seo.ogImageUrl,
    ogImageAlt: content.productsPage.seo.ogImageAlt || "Cemimax products"
  });
}

type DocumentCategory = "TDS" | "SDS" | "BPIR";

type DownloadLink = {
  label: string;
  fileUrl?: string | null;
};

type SiteDownloadLink = {
  category?: string;
  title?: string;
  fileUrl?: string | null;
  relatedProductTitle?: string | null;
};

type ResolvedDownloadLink = {
  label: string;
  fileUrl: string;
};

const downloadOrder: Record<string, number> = {
  TDS: 0,
  SDS: 1,
  BPIR: 2
};

const categoryOrder = [
  "Leveling Compound",
  "Primers & Moisture Retarders",
  "Adhesive",
  "Patching Compound",
  "Decorative Finishes",
  "Tiling",
  "Others"
];

function sortCategories<T extends { title: string }>(categories: T[]) {
  return [...categories].sort((left, right) => {
    const leftIndex = categoryOrder.indexOf(left.title);
    const rightIndex = categoryOrder.indexOf(right.title);

    const normalizedLeft = leftIndex === -1 ? Number.MAX_SAFE_INTEGER : leftIndex;
    const normalizedRight = rightIndex === -1 ? Number.MAX_SAFE_INTEGER : rightIndex;

    if (normalizedLeft !== normalizedRight) {
      return normalizedLeft - normalizedRight;
    }

    return left.title.localeCompare(right.title);
  });
}

function mergeProductDownloads(
  productDownloads: DownloadLink[],
  siteDownloads: SiteDownloadLink[],
  productTitle: string
) : ResolvedDownloadLink[] {
  const merged = [
    ...productDownloads,
    ...siteDownloads
      .filter((download) => download.relatedProductTitle === productTitle)
      .map((download) => ({
        label: download.category || download.title || "Download",
        fileUrl: download.fileUrl
      }))
  ];

  const seen = new Set<string>();

  return merged.filter((download): download is ResolvedDownloadLink => {
    if (download.label === "NZ Brochure" || !download.fileUrl) {
      return false;
    }

    const key = `${download.label}:${download.fileUrl}`;

    if (seen.has(key)) {
      return false;
    }

    seen.add(key);
    return true;
  }).sort((left, right) => {
    const leftRank = downloadOrder[left.label] ?? 99;
    const rightRank = downloadOrder[right.label] ?? 99;

    if (leftRank !== rightRank) {
      return leftRank - rightRank;
    }

    return left.label.localeCompare(right.label);
  });
}

export default async function ProductsPage() {
  const content = await getSiteData();
  const categoriesWithProducts = sortCategories(content.productCategories).map((category) => ({
    ...category,
    slug: slugify(category.title),
    products: content.products.filter((product) => product.category?.title === category.title)
  }));

  return (
    <div className="space-y-10">
      <section className="container-shell pt-8 pb-14">
        <div className="relative overflow-hidden rounded-[30px] border border-slate-200 bg-slate-950 shadow-[0_24px_70px_rgba(15,23,42,0.12)]">
          <div className="absolute inset-0">
            <Image
              src="/products/decorative-finishes-banner.png"
              alt="Decorative finishes banner"
              fill
              priority
              className="object-cover object-center"
            />
            <div className="absolute inset-0 bg-slate-950/35" />
          </div>
          <div className="relative flex min-h-[260px] items-center justify-center px-6 py-12 sm:min-h-[300px] sm:px-10 lg:min-h-[340px]">
            <FadeIn>
              <div className="max-w-5xl text-center text-white">
                <h1 className="text-3xl font-bold tracking-tight sm:text-5xl lg:text-6xl">
                  New Zealand flooring, tiling, repair, and substrate preparation systems
                </h1>
                <p className="mx-auto mt-6 max-w-4xl text-base leading-8 text-white/85 sm:text-lg">
                  Browse the Cemimax New Zealand product directory across adhesives, primers, moisture
                  retarders, leveling compounds, patching systems, tiling products, and specialist repair
                  materials.
                </p>
              </div>
            </FadeIn>
          </div>
        </div>
      </section>

      <section className="container-shell pt-8 pb-10">
        <div className="space-y-12">
          {categoriesWithProducts.map((category) => (
            <section key={category.title} id={category.slug} className="scroll-mt-24">
              <FadeIn>
                <div className="mb-5 border-b border-slate-200 pb-4">
                  <p className="text-sm font-bold uppercase tracking-[0.24em] text-[#E5007E]">
                    {category.title}
                  </p>
                  <p className="mt-3 max-w-2xl text-sm leading-7 text-slate-600">
                    {compactText(portableTextToPlainText(category.description), 120)}
                  </p>
                </div>
              </FadeIn>

              <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-4">
                {category.products.map((product, index) => {
                  const downloads = mergeProductDownloads(product.downloads, content.downloads, product.title);
                  const descriptionText = compactText(
                    portableTextToPlainText(product.shortDescription) ||
                      portableTextToPlainText(product.applicationUse),
                    96
                  );

                  return (
                    <FadeIn key={product.title} delayMs={index * 35}>
                      <article className="flex h-full flex-col overflow-hidden rounded-[1.35rem] border border-slate-200 bg-white shadow-[0_16px_40px_rgba(15,23,42,0.06)]">
                        <div className="flex min-h-[180px] items-center justify-center bg-white p-4">
                          {product.image?.url ? (
                            <Image
                              src={product.image.url}
                              alt={product.image.alt || product.title}
                              width={640}
                              height={640}
                              className="h-auto max-h-[150px] w-auto max-w-full object-contain mix-blend-multiply"
                            />
                          ) : (
                            <div className="text-sm text-slate-400">Product image</div>
                          )}
                        </div>

                        <div className="flex flex-1 flex-col border-t border-slate-100 p-4">
                          <h2 className="text-lg font-bold tracking-tight text-slate-950">
                            {product.title}
                          </h2>
                          <p className="mt-2 text-xs leading-6 text-slate-600">{descriptionText}</p>

                          <div className="mt-4 flex flex-wrap gap-2">
                            {downloads.map((download) => (
                              <a
                                key={`${product.title}-${download.label}`}
                                href={download.fileUrl}
                                target="_blank"
                                rel="noreferrer"
                                className={`inline-flex min-w-[90px] items-center justify-center rounded-full border px-3 py-2 text-[11px] font-semibold transition ${downloadButtonClass(download.label)}`}
                              >
                                {download.label}
                              </a>
                            ))}
                          </div>
                        </div>
                      </article>
                    </FadeIn>
                  );
                })}
              </div>
            </section>
          ))}
        </div>
      </section>
    </div>
  );
}
