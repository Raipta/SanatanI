"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { TempleSkyline } from "@/components/temple-skyline";
import { ArrowRight } from "lucide-react";

export function Hero() {
  return (
    <section className="relative overflow-hidden bg-radial-glow">
      <div className="container relative z-10 flex flex-col items-center pb-28 pt-20 text-center md:pt-28">
        <motion.span
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="eyebrow"
        >
          <span className="h-px w-6 bg-saffron-600" />
          Sanatan Dharma · सनातन धर्म
        </motion.span>

        <motion.h1
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="mt-6 max-w-3xl text-4xl leading-tight sm:text-5xl md:text-6xl"
        >
          Discover the Wisdom of{" "}
          <span className="relative whitespace-nowrap text-saffron">
            Sanatan Dharma
          </span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="mt-6 max-w-xl text-balance text-base text-ink-soft dark:text-cream/70 md:text-lg"
        >
          Scriptures, deities, temples and living tradition — explored with
          clarity and care, for the curious and the devoted alike.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.3 }}
          className="mt-9 flex flex-wrap items-center justify-center gap-4"
        >
          <Button asChild size="lg">
            <Link href="/articles">
              Begin Reading <ArrowRight className="h-4 w-4" />
            </Link>
          </Button>
          <Button asChild size="lg" variant="outline">
            <Link href="/festivals">Explore Festivals</Link>
          </Button>
        </motion.div>
      </div>

      {/* Diya glow, ambient */}
      <div
        aria-hidden
        className="pointer-events-none absolute left-1/2 top-8 h-40 w-40 -translate-x-1/2 animate-flicker rounded-full bg-diya-glow blur-2xl md:h-56 md:w-56"
      />

      {/* Temple horizon signature element */}
      <TempleSkyline className="absolute bottom-0 left-0 h-24 w-full text-maroon/90 dark:text-maroon-900 md:h-32" />
      <div className="absolute bottom-0 left-0 h-24 w-full bg-gradient-to-t from-cream/0 to-cream/0 dark:from-temple-bg/0 md:h-32" />
    </section>
  );
}
