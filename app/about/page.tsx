import type { Metadata } from "next";
import { SectionHeading } from "@/components/section-heading";
import { LotusDivider } from "@/components/lotus-divider";

export const metadata: Metadata = {
  title: "About",
  description:
    "SANATAN is a knowledge platform dedicated to presenting Hindu Dharma with clarity, accuracy and respect.",
};

export default function AboutPage() {
  return (
    <div className="container-narrow py-16">
      <SectionHeading
        eyebrow="Our Purpose"
        title="Why SANATAN"
        description="A platform built to make the depth of Sanatan Dharma accessible — without diluting it."
      />
      <LotusDivider className="my-10" />
      <div className="space-y-6 text-[1.05rem] leading-relaxed text-ink-soft dark:text-cream/80">
        <p>
          Sanatan Dharma — often called Hinduism — is one of the oldest living
          traditions in the world, spanning scripture, philosophy, ritual,
          art and daily life. Its depth can be difficult to approach through
          scattered, inconsistent sources.
        </p>
        <p>
          SANATAN exists to change that: a single, carefully written home for
          the scriptures, deities, temples, festivals and practices that make
          up this tradition, presented with the clarity of a modern
          publication and the care the subject deserves.
        </p>
        <p>
          We are not affiliated with any single lineage, sect or
          organisation. Our aim is a faithful, well-sourced introduction for
          the curious, and a useful reference for those already walking the
          path.
        </p>
      </div>
    </div>
  );
}
