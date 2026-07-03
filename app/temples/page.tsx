import type { Metadata } from "next";
import { temples } from "@/lib/data";
import { SectionHeading } from "@/components/section-heading";
import { Card, CardContent } from "@/components/ui/card";
import { Landmark } from "lucide-react";

export const metadata: Metadata = {
  title: "Temples",
  description:
    "A guide to sacred Hindu temples across Bharat — their deities, history and significance.",
};

export default function TemplesPage() {
  return (
    <div className="container py-16">
      <SectionHeading
        eyebrow="Sacred Places"
        title="Temples Across Bharat"
        description="Living centres of worship, architecture and community — a starting guide to the temples of the subcontinent."
      />
      <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {temples.map((t) => (
          <Card key={t.slug}>
            <CardContent>
              <Landmark className="h-6 w-6 text-saffron" />
              <h2 className="mt-4 text-xl">{t.name}</h2>
              <p className="mt-1 text-xs font-semibold uppercase tracking-wide text-maroon dark:text-gold-300">
                {t.location}, {t.state}
              </p>
              <p className="mt-1 text-sm font-medium text-saffron-600 dark:text-saffron-400">
                Deity: {t.deity}
              </p>
              <p className="mt-3 text-sm text-ink-soft dark:text-cream/60">
                {t.description}
              </p>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
