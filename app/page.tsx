import Link from "next/link";
import { Hero } from "@/components/hero";
import { SectionHeading } from "@/components/section-heading";
import { ArticleCard } from "@/components/article-card";
import { LotusDivider } from "@/components/lotus-divider";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { articles, categories, temples, festivals } from "@/lib/data";
import { ArrowRight, BookOpen, Landmark, Sparkles, Sun } from "lucide-react";

const categoryIcons: Record<string, React.ReactNode> = {
  Scriptures: <BookOpen className="h-5 w-5" />,
  Deities: <Sparkles className="h-5 w-5" />,
  Festivals: <Sun className="h-5 w-5" />,
  Temples: <Landmark className="h-5 w-5" />,
  Practice: <Sparkles className="h-5 w-5" />,
  Philosophy: <BookOpen className="h-5 w-5" />,
};

export default function HomePage() {
  const featured = articles.filter((a) => a.featured);
  const latest = articles.slice(0, 6);

  return (
    <>
      <Hero />

      {/* Category strip */}
      <section className="border-y border-ink/10 bg-cream-100 py-6 dark:border-temple-border dark:bg-temple-card">
        <div className="container flex flex-wrap items-center justify-center gap-3">
          {categories.map((c) => (
            <Link
              key={c}
              href={`/articles?category=${encodeURIComponent(c)}`}
              className="flex items-center gap-2 rounded-full border border-ink/10 bg-white px-4 py-2 text-sm font-medium text-ink-soft transition-colors hover:border-saffron/40 hover:text-saffron dark:border-temple-border dark:bg-temple-card2 dark:text-cream/70 dark:hover:text-saffron-400"
            >
              {categoryIcons[c]}
              {c}
            </Link>
          ))}
        </div>
      </section>

      {/* Featured articles */}
      <section className="container py-20">
        <SectionHeading
          eyebrow="Featured"
          title="Begin with these teachings"
          description="A starting point for seekers new to the tradition, and a return point for those who already walk the path."
        />
        <div className="mt-12 grid gap-6 sm:grid-cols-2">
          {featured.map((a) => (
            <ArticleCard key={a.slug} article={a} />
          ))}
        </div>
      </section>

      <LotusDivider />

      {/* Latest articles */}
      <section className="container py-20">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <SectionHeading
            align="left"
            eyebrow="Latest"
            title="Recent Writing"
            description="Fresh perspectives on scripture, deity, festival and daily practice."
          />
          <Button asChild variant="outline">
            <Link href="/articles">
              View all articles <ArrowRight className="h-4 w-4" />
            </Link>
          </Button>
        </div>
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {latest.map((a) => (
            <ArticleCard key={a.slug} article={a} />
          ))}
        </div>
      </section>

      {/* Temples */}
      <section className="bg-cream-100 py-20 dark:bg-temple-card">
        <div className="container">
          <SectionHeading
            eyebrow="Sacred Places"
            title="Temples Across Bharat"
            description="From the banks of the Ganga to the shores of the Arabian Sea, a glimpse into living centres of worship."
          />
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {temples.map((t) => (
              <Card key={t.slug}>
                <CardContent>
                  <Landmark className="h-6 w-6 text-saffron" />
                  <h3 className="mt-4 text-lg">{t.name}</h3>
                  <p className="mt-1 text-xs font-medium uppercase tracking-wide text-maroon dark:text-gold-300">
                    {t.location}, {t.state}
                  </p>
                  <p className="mt-3 text-sm text-ink-soft dark:text-cream/60">
                    {t.description}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
          <div className="mt-10 text-center">
            <Button asChild variant="outline">
              <Link href="/temples">
                Explore all temples <ArrowRight className="h-4 w-4" />
              </Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Festivals */}
      <section className="container py-20">
        <SectionHeading
          eyebrow="The Calendar"
          title="Festivals Through the Year"
          description="Sanatan Dharma moves with the seasons — each festival a marker of story, gratitude and renewal."
        />
        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {festivals.map((f) => (
            <Link
              key={f.slug}
              href="/festivals"
              className="group flex items-start gap-4 rounded-xl2 border border-ink/10 bg-white/60 p-5 transition-colors hover:border-saffron/40 dark:border-temple-border dark:bg-temple-card2"
            >
              <span className="font-deva text-2xl text-gold-600 dark:text-gold-300">
                {f.devanagari}
              </span>
              <div>
                <h3 className="text-base font-semibold group-hover:text-saffron transition-colors">
                  {f.name}
                </h3>
                <p className="text-xs text-ink-soft/80 dark:text-cream/40">
                  {f.season}
                </p>
                <p className="mt-1 text-sm text-ink-soft dark:text-cream/60">
                  {f.description}
                </p>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Newsletter / CTA */}
      <section className="relative overflow-hidden bg-maroon py-20 text-cream">
        <div className="container relative z-10 mx-auto max-w-xl text-center">
          <span className="font-deva text-3xl text-gold-300">ॐ</span>
          <h2 className="mt-4 text-3xl sm:text-4xl">
            A weekly verse, delivered with care
          </h2>
          <p className="mt-4 text-cream/70">
            Join thousands of readers receiving one teaching, one story and
            one practice each week — no noise, just wisdom.
          </p>
          <form className="mx-auto mt-8 flex max-w-md flex-col gap-3 sm:flex-row">
            <label htmlFor="newsletter-email" className="sr-only">
              Email address
            </label>
            <input
              id="newsletter-email"
              type="email"
              required
              placeholder="you@example.com"
              className="h-12 flex-1 rounded-full border border-cream/20 bg-white/10 px-5 text-sm text-cream placeholder:text-cream/50 focus:border-gold-300 focus:outline-none"
            />
            <Button size="lg" className="shrink-0">
              Subscribe
            </Button>
          </form>
        </div>
      </section>
    </>
  );
}
