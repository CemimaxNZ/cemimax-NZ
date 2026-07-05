import type { Metadata } from "next";
import Image from "next/image";

import { PageHero } from "@/components/page-hero";
import { RichText } from "@/components/rich-text";
import { getSiteData, portableTextToPlainText } from "@/lib/content";
import { buildPageMetadata } from "@/lib/metadata";

type BlogPostPageProps = {
  params: Promise<{ slug: string }>;
};

export async function generateStaticParams() {
  const content = await getSiteData();
  return content.blogPosts.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({
  params
}: BlogPostPageProps): Promise<Metadata> {
  const { slug } = await params;
  const content = await getSiteData();
  const post = content.blogPosts.find((item) => item.slug === slug);

  if (!post) {
    return {};
  }

  return {
    ...buildPageMetadata({
      title: post.seo.title || post.title,
      description:
        post.seo.description ||
        portableTextToPlainText(post.excerpt) ||
        portableTextToPlainText(post.body),
      canonicalPath: `/blog/${post.slug}`,
      ogImageUrl: post.seo.ogImageUrl || post.coverImage?.url,
      ogImageAlt: post.seo.ogImageAlt || post.coverImage?.alt || post.title
    })
  };
}

export default async function BlogPostPage({ params }: BlogPostPageProps) {
  const { slug } = await params;
  const content = await getSiteData();
  const post = content.blogPosts.find((item) => item.slug === slug);

  if (!post) {
    return (
      <section className="container-shell py-20">
        <div className="card p-8 text-slate-600">This article could not be found.</div>
      </section>
    );
  }

  return (
    <>
      <PageHero
        eyebrow="Blog article"
        title={post.title}
        description={<RichText value={post.excerpt} variant="hero" />}
      />

      <section className="container-shell py-16">
        <article className="card overflow-hidden p-6 sm:p-8">
          {post.coverImage?.url ? (
            <div className="overflow-hidden rounded-[1.5rem] border border-slate-200">
              <Image
                src={post.coverImage.url}
                alt={post.coverImage.alt || post.title}
                width={1440}
                height={960}
                className="h-full w-full object-cover"
              />
            </div>
          ) : null}
          <div className="mt-8 max-w-3xl">
            <RichText value={post.body} className="space-y-5" />
          </div>
        </article>
      </section>
    </>
  );
}
