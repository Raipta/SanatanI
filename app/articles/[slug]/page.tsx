import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { articles, getArticleBySlug } from "@/lib/data";
import { Badge } from "@/components/ui/badge";
import { LotusDivider } from "@/components/lotus-divider";
import { ArticleCard } from "@/components/article-card";
import { formatDate, readingTime } from "@/lib/utils";
import { ArrowLeft } from "lucide-react";

export function generateStaticParams() {
  return articles.map((a) => ({ slug: a.slug }));
}

export function generateMetadata({
  params,
}: {
  params: { slug: string };
}): Metadata {
  const article = getArticleBySlug(params.slug);
  if (!article) return {};
  return {
    title: article.title,
    description: article.excerpt,
    openGraph: {
      title: article.title,
      description: article.excerpt,
      type: "article",
      publishedTime: article.date,
      authors: [article.author],
    },
    alternates: { canonical: `/articles/${article.slug}` },
  };
}

export default function ArticlePage({
  params,
}: {
  params: { slug: string };
}) {
  const article = getArticleBySlug(params.slug);
  if (!article) notFound();

  const related = articles
    .filter((a) => a.category === article.category && a.slug !== article.slug)
    .slice(0, 3);

  return (
    <article className="container-narrow py-14">
      <Link
        href="/articles"
        className="inline-flex items-center gap-2 text-sm font-medium text-ink-soft hover:text-saffron dark:text-cream/60"
      >
        <ArrowLeft className="h-4 w-4" /> Back to Articles
      </Link>

      <header className="mt-8 text-center">
        <Badge>{article.category}</Badge>
        {article.devanagari && (
          <p className="font-deva mt-4 text-3xl text-saffron-600 dark:text-gold-300">
            {article.devanagari}
          </p>
        )}
        <h1 className="mt-4 text-3xl sm:text-4xl">{article.title}</h1>
        <div className="mt-4 flex items-center justify-center gap-3 text-sm text-ink-soft dark:text-cream/50">
          <span>{article.author}</span>
          <span aria-hidden>·</span>
          <span>{formatDate(article.date)}</span>
          <span aria-hidden>·</span>
          <span>{readingTime(article.wordCount)}</span>
        </div>
      </header>

      <LotusDivider className="my-10" />

      <div className="prose-content space-y-6 text-[1.05rem] leading-relaxed text-ink-soft dark:text-cream/80">
        {article.content.map((para, i) => (
          <p key={i}>{para}</p>
        ))}
      </div>

      {related.length > 0 && (
        <section className="mt-20">
          <h2 className="text-2xl">More on {article.category}</h2>
          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {related.map((a) => (
              <ArticleCard key={a.slug} article={a} />
            ))}
          </div>
        </section>
      )}

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Article",
            headline: article.title,
            description: article.excerpt,
            author: { "@type": "Person", name: article.author },
            datePublished: article.date,
          }),
        }}
      />
    </article>
  );
}
