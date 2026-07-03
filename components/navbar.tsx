"use client";

import * as React from "react";
import Link from "next/link";
import { Menu, X, Search } from "lucide-react";
import { ThemeToggle } from "@/components/theme-toggle";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const links = [
  { href: "/articles", label: "Articles" },
  { href: "/temples", label: "Temples" },
  { href: "/festivals", label: "Festivals" },
  { href: "/about", label: "About" },
];

export function Navbar() {
  const [open, setOpen] = React.useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-ink/10 bg-cream/85 backdrop-blur-md dark:border-temple-border dark:bg-temple-bg/85">
      <div className="container flex h-16 items-center justify-between">
        <Link href="/" className="flex items-center gap-2 group">
          <span className="font-deva text-2xl text-saffron leading-none group-hover:scale-110 transition-transform">
            ॐ
          </span>
          <span className="font-display text-xl tracking-wide">SANATAN</span>
        </Link>

        <nav className="hidden md:flex items-center gap-8">
          {links.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              className="text-sm font-medium text-ink-soft hover:text-saffron transition-colors dark:text-cream/80 dark:hover:text-saffron-400"
            >
              {l.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-1">
          <Button variant="ghost" size="icon" aria-label="Search">
            <Search className="h-5 w-5" />
          </Button>
          <ThemeToggle />
          <Button
            variant="ghost"
            size="icon"
            className="md:hidden"
            aria-label="Toggle menu"
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </Button>
        </div>
      </div>

      <div
        className={cn(
          "md:hidden overflow-hidden border-t border-ink/10 dark:border-temple-border transition-[max-height] duration-300",
          open ? "max-h-64" : "max-h-0"
        )}
      >
        <nav className="container flex flex-col gap-1 py-3">
          {links.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              onClick={() => setOpen(false)}
              className="rounded-lg px-3 py-2.5 text-sm font-medium hover:bg-ink/5 dark:hover:bg-temple-card"
            >
              {l.label}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  );
}
