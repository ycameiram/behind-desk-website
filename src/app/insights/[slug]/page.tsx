import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { Container } from "@/components/layout/Container";
import { getInsight, getInsightSlugs } from "@/lib/insights";

/** Returned while there are no posts: Cache Components rejects an empty list. */
const PLACEHOLDER_SLUG = "__placeholder__";

export async function generateStaticParams() {
  const slugs = await getInsightSlugs();
  return slugs.length ? slugs.map((slug) => ({ slug })) : [{ slug: PLACEHOLDER_SLUG }];
}

export async function generateMetadata({
  params,
}: PageProps<"/insights/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const post = await getInsight(slug);
  if (!post) return { title: "Not found", robots: { index: false } };
  const { title, excerpt, image } = post.meta;
  return {
    title,
    description: excerpt,
    alternates: { canonical: `/insights/${slug}` },
    openGraph: { type: "article", title, description: excerpt, images: [image] },
  };
}

export default async function InsightPage({ params }: PageProps<"/insights/[slug]">) {
  const { slug } = await params;
  const post = await getInsight(slug);
  if (!post) notFound();
  const { Content, meta } = post;

  return (
    <Container as="article" className="py-24">
      <p className="eyebrow text-gold-text">{meta.tag}</p>
      <h1 className="mt-4">{meta.title}</h1>
      <p className="mt-6 lead">TODO: Design the article template.</p>
      <div className="mt-10">
        <Content />
      </div>
    </Container>
  );
}
