import type { Metadata } from "next";
import { Rozha_One, Inter, Noto_Sans_Devanagari } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/theme-provider";
import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";

const display = Rozha_One({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-display",
  display: "swap",
});

const body = Inter({
  subsets: ["latin"],
  variable: "--font-body",
  display: "swap",
});

const deva = Noto_Sans_Devanagari({
  subsets: ["devanagari"],
  weight: ["400", "600"],
  variable: "--font-deva",
  display: "swap",
});

const SITE_URL = "https://sanatan.app";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "SANATAN — Discover the Wisdom of Sanatan Dharma",
    template: "%s | SANATAN",
  },
  description:
    "SANATAN is a premium knowledge platform on Hindu Dharma — scriptures, deities, temples, festivals and daily practice, explained with clarity and care.",
  keywords: [
    "Sanatan Dharma",
    "Hinduism",
    "Bhagavad Gita",
    "Hindu temples",
    "Hindu festivals",
    "Bhakti",
    "Hindu deities",
    "Vedas",
    "Puja",
  ],
  authors: [{ name: "SANATAN" }],
  openGraph: {
    type: "website",
    url: SITE_URL,
    siteName: "SANATAN",
    title: "SANATAN — Discover the Wisdom of Sanatan Dharma",
    description:
      "Scriptures, deities, temples and living tradition, explored with clarity and care.",
    images: [{ url: "/og-image.jpg", width: 1200, height: 630 }],
  },
  twitter: {
    card: "summary_large_image",
    title: "SANATAN — Discover the Wisdom of Sanatan Dharma",
    description:
      "Scriptures, deities, temples and living tradition, explored with clarity and care.",
    images: ["/og-image.jpg"],
  },
  robots: { index: true, follow: true },
  alternates: { canonical: SITE_URL },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${display.variable} ${body.variable} ${deva.variable} font-body`}>
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange
        >
          <a
            href="#main-content"
            className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[100] focus:rounded-full focus:bg-saffron focus:px-4 focus:py-2 focus:text-white"
          >
            Skip to content
          </a>
          <Navbar />
          <main id="main-content">{children}</main>
          <Footer />
        </ThemeProvider>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "WebSite",
              name: "SANATAN",
              url: SITE_URL,
              description:
                "A premium knowledge platform on Hindu Dharma & Bhakti.",
              potentialAction: {
                "@type": "SearchAction",
                target: `${SITE_URL}/articles?q={search_term_string}`,
                "query-input": "required name=search_term_string",
              },
            }),
          }}
        />
      </body>
    </html>
  );
}
