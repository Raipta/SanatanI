import type { Metadata } from "next";
import { festivals } from "@/lib/data";
import { SectionHeading } from "@/components/section-heading";

export const metadata: Metadata = {
  title: "Festivals",
  description:
    "The Hindu festival calendar — Diwali, Holi, Navaratri, Maha Shivaratri and more, explained.",
};

export default function FestivalsPage() {
  return (
    <div className="container py-16">
      <SectionHeading
        eyebrow="The Calendar"
        title="Festivals Through the Year"
        description="Sanatan Dharma moves with the seasons — each festival a marker of story, gratitude and renewal."
      />
      <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {festivals.map((f) => (
          <div
            key={f.slug}
            className="flex items-start gap-4 rounded-xl2 border border-ink/10 bg-white/60 p-6 dark:border-temple-border dark:bg-temple-card"
          >
            <span className="font-deva text-3xl text-gold-600 dark:text-gold-300">
              {f.devanagari}
            </span>
            <div>
              <h2 className="text-lg font-semibold">{f.name}</h2>
              <p className="text-xs font-medium uppercase tracking-wide text-saffron-600 dark:text-saffron-400">
                {f.season}
              </p>
              <p className="mt-2 text-sm text-ink-soft dark:text-cream/60">
                {f.description}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
