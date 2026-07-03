import Link from "next/link";
import { Article } from "@/lib/data";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { formatDate, readingTime } from "@/lib/utils";
import { ArrowUpRight } from "lucide-react";

export function ArticleCard({ article }: { article: Article }) {
  return (
    <Link href={`/articles/${article.slug}`} className="group block h-full">
      <Card className="flex h-full flex-col transition-transform duration-300 group-hover:-translate-y-1">
        <div className="relative flex h-36 items-center justify-center bg-gradient-to-br from-saffron-50 to-gold-300/30 dark:from-temple-card2 dark:to-maroon-900/40">
          {article.devanagari && (
            <span className="font-deva text-3xl text-saffron-600 dark:text-gold-300">
              {article.devanagari}
            </span>
          )}
          <ArrowUpRight className="absolute right-3 top-3 h-4 w-4 text-ink-soft opacity-0 transition-opacity group-hover:opacity-100 dark:text-cream/60" />
        </div>
        <CardContent className="flex flex-1 flex-col">
          <Badge>{article.category}</Badge>
          <h3 className="mt-3 text-lg leading-snug group-hover:text-saffron transition-colors">
            {article.title}
          </h3>
          <p className="mt-2 flex-1 text-sm text-ink-soft dark:text-cream/60">
            {article.excerpt}
          </p>
          <div className="mt-4 flex items-center justify-between text-xs text-ink-soft/80 dark:text-cream/40">
            <span>{formatDate(article.date)}</span>
            <span>{readingTime(article.wordCount)}</span>
          </div>
        </CardContent>
      </Card>
    </Link>
  );
}
