import type { Metadata } from "next";
import { SectionHeading } from "@/components/section-heading";

export const metadata: Metadata = { title: "Privacy Policy" };

export default function PrivacyPage() {
  return (
    <div className="container-narrow py-16">
      <SectionHeading eyebrow="Legal" title="Privacy Policy" />
      <div className="mt-10 space-y-6 text-sm leading-relaxed text-ink-soft dark:text-cream/70">
        <p>
          This placeholder policy should be replaced with SANATAN&apos;s
          actual data practices before launch, including details on cookies,
          analytics, and any third-party advertising partners such as Google
          AdSense.
        </p>
        <p>
          Cover: what data is collected (e.g. analytics, newsletter
          sign-ups), how it is used, third-party services in use, cookie
          consent, and how users can contact SANATAN with privacy requests.
        </p>
      </div>
    </div>
  );
}
