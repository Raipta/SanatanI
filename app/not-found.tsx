import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function NotFound() {
  return (
    <div className="container flex flex-col items-center justify-center py-32 text-center">
      <span className="font-deva text-5xl text-saffron">ॐ</span>
      <h1 className="mt-6 text-4xl">Page Not Found</h1>
      <p className="mt-4 max-w-md text-ink-soft dark:text-cream/60">
        This page has wandered off the path. Let&apos;s guide you back home.
      </p>
      <Button asChild size="lg" className="mt-8">
        <Link href="/">Return Home</Link>
      </Button>
    </div>
  );
}
