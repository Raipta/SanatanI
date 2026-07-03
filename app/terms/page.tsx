import type { Metadata } from "next";
import { SectionHeading } from "@/components/section-heading";

export const metadata: Metadata = { title: "Terms of Use" };

export default function TermsPage() {
  return (
    <div className="container-narrow py-16">
      <SectionHeading eyebrow="Legal" title="Terms of Use" />
      <div className="mt-10 space-y-6 text-sm leading-relaxed text-ink-soft dark:text-cream/70">
        <p>
          This placeholder should be replaced with SANATAN&apos;s actual
          terms before launch, covering acceptable use, content ownership,
          and disclaimers regarding religious and historical interpretation.
        </p>
      </div>
    </div>
  );
}
