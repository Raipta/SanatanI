import type { Metadata } from "next";
import Link from "next/link";
import { articles, categories } from "@/lib/data";
import { ArticleCard } from "@/components/article-card";
import { SectionHeading } from "@/components/section-heading";
import { cn } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Articles",
  description:
    "Explore scriptures, deities, festivals, temples, philosophy and daily practice — the full SANATAN article library.",
};

export default function ArticlesPage({
  searchParams,
}: {
  searchParams: { category?: string };
}) {
  const active = searchParams.category;
  const list = active
    ? articles.filter((a) => a.category === active)
    : articles;

  return (
    <div className="container py-16">
      <SectionHeading
        eyebrow="Library"
        title="All Articles"
        description="Every teaching, story and guide published on SANATAN, organised by theme."
      />

      <div className="mt-10 flex flex-wrap justify-center gap-2">
        <Link
          href="/articles"
          className={cn(
            "rounded-full border px-4 py-2 text-sm font-medium transition-colors",
            !active
              ? "border-saffron bg-saffron text-white"
              : "border-ink/15 text-ink-soft hover:border-saffron/40 dark:border-temple-border dark:text-cream/70"
          )}
        >
          All
        </Link>
        {categories.map((c) => (
          <Link
            key={c}
            href={`/articles?category=${encodeURIComponent(c)}`}
            className={cn(
              "rounded-full border px-4 py-2 text-sm font-medium transition-colors",
              active === c
                ? "border-saffron bg-saffron text-white"
                : "border-ink/15 text-ink-soft hover:border-saffron/40 dark:border-temple-border dark:text-cream/70"
            )}
          >
            {c}
          </Link>
        ))}
      </div>

      {list.length > 0 ? (
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {list.map((a) => (
            <ArticleCard key={a.slug} article={a} />
          ))}
        </div>
      ) : (
        <p className="mt-16 text-center text-ink-soft dark:text-cream/60">
          No articles in this category yet — check back soon.
        </p>
      )}
    </div>
  );
}
