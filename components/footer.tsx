import Link from "next/link";
import { categories } from "@/lib/data";
import { LotusDivider } from "@/components/lotus-divider";

export function Footer() {
  return (
    <footer className="border-t border-ink/10 bg-cream-100 dark:border-temple-border dark:bg-temple-card">
      <div className="container py-14">
        <LotusDivider className="mb-10" />
        <div className="grid gap-10 md:grid-cols-4">
          <div>
            <Link href="/" className="flex items-center gap-2">
              <span className="font-deva text-2xl text-saffron">ॐ</span>
              <span className="font-display text-xl">SANATAN</span>
            </Link>
            <p className="mt-3 max-w-xs text-sm text-ink-soft dark:text-cream/60">
              Discover the Wisdom of Sanatan Dharma — scriptures, deities,
              temples and living tradition, explained clearly.
            </p>
          </div>

          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wide text-maroon dark:text-gold-300">
              Explore
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {categories.map((c) => (
                <li key={c}>
                  <Link
                    href={`/articles?category=${encodeURIComponent(c)}`}
                    className="text-ink-soft hover:text-saffron dark:text-cream/70 dark:hover:text-saffron-400"
                  >
                    {c}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wide text-maroon dark:text-gold-300">
              Site
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li><Link href="/about" className="text-ink-soft hover:text-saffron dark:text-cream/70 dark:hover:text-saffron-400">About</Link></li>
              <li><Link href="/temples" className="text-ink-soft hover:text-saffron dark:text-cream/70 dark:hover:text-saffron-400">Temples</Link></li>
              <li><Link href="/festivals" className="text-ink-soft hover:text-saffron dark:text-cream/70 dark:hover:text-saffron-400">Festivals</Link></li>
              <li><Link href="/sitemap.xml" className="text-ink-soft hover:text-saffron dark:text-cream/70 dark:hover:text-saffron-400">Sitemap</Link></li>
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wide text-maroon dark:text-gold-300">
              Legal
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li><Link href="/privacy" className="text-ink-soft hover:text-saffron dark:text-cream/70 dark:hover:text-saffron-400">Privacy Policy</Link></li>
              <li><Link href="/terms" className="text-ink-soft hover:text-saffron dark:text-cream/70 dark:hover:text-saffron-400">Terms of Use</Link></li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-3 border-t border-ink/10 pt-6 text-xs text-ink-soft dark:border-temple-border dark:text-cream/50 sm:flex-row">
          <p>© {new Date().getFullYear()} SANATAN. All rights reserved.</p>
          <p>Built with reverence, for seekers everywhere.</p>
        </div>
      </div>
    </footer>
  );
}
