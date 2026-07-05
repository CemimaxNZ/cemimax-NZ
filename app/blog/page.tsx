import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

import { FadeIn } from "@/components/fade-in";
import { PageHero } from "@/components/page-hero";
import { RichText } from "@/components/rich-text";
import { getSiteData, portableTextToPlainText } from "@/lib/content";
import { buildPageMetadata } from "@/lib/metadata";

export async function generateMetadata(): Promise<Metadata> {
  const content = await getSiteData();
  const description =
    content.blogPage.seo.description ||
    portableTextToPlainText(content.blogPage.description) ||
    "Cemimax blog hub for flooring system insights, technical guides, and New Zealand project advice.";

  return buildPageMetadata({
    title: content.blogPage.seo.title || "Blog",
    description,
    canonicalPath: "/blog",
    ogImageUrl: content.blogPage.seo.ogImageUrl,
    ogImageAlt: content.blogPage.seo.ogImageAlt || "Cemimax blog"
  });
}

export default async function BlogPage() {
  const content = await getSiteData();

  return (
    <>
      <PageHero
        eyebrow={content.blogPage.eyebrow}
        title={content.blogPage.title}
        description={<RichText value={content.blogPage.description} variant="hero" />}
      />

      <section className="container-shell py-20">
        {content.blogPosts.length ? (
          <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
            {content.blogPosts.map((post, index) => (
              <FadeIn key={post.slug} delayMs={index * 80}>
                <article className="card h-full overflow-hidden p-5">
                  {post.coverImage?.url ? (
                    <div className="overflow-hidden rounded-[1.25rem] border border-slate-200">
                      <Image
                        src={post.coverImage.url}
                        alt={post.coverImage.alt || post.title}
                        width={960}
                        height={720}
                        className="h-52 w-full object-cover"
                      />
                    </div>
                  ) : null}
                  <div className="mt-5">
                    <p className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-500">
                      {post.publishedAt
                        ? new Intl.DateTimeFormat("en-NZ", {
                            day: "numeric",
                            month: "long",
                            year: "numeric"
                          }).format(new Date(post.publishedAt))
                        : "Blog article"}
                    </p>
                    <h2 className="mt-3 text-2xl font-semibold text-slate-950">{post.title}</h2>
                    <RichText value={post.excerpt} variant="compact" className="mt-3" />
                    <Link
                      href={`/blog/${post.slug}`}
                      className="mt-5 inline-flex text-sm font-semibold text-accent"
                    >
                      Read article
                    </Link>
                  </div>
                </article>
              </FadeIn>
            ))}
          </div>
        ) : (
          <div className="card p-8">
            <p className="text-sm leading-7 text-slate-600">
              No blog posts have been published yet. Once Sanity is connected, editors can add articles here without touching the code.
            </p>
          </div>
        )}
      </section>
    </>
  );
}
