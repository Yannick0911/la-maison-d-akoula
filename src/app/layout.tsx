import type { Metadata } from "next";
import { Fraunces, Manrope, Italiana, Syne } from "next/font/google";
import "./globals.css";
import SmoothScroll from "@/components/layout/SmoothScroll";
import PageTransition from "@/components/layout/PageTransition";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import DemoNotice from "@/components/layout/DemoNotice";
import { siteConfig } from "@/lib/content/site";
import { isDemo } from "@/lib/site-mode";

const fraunces = Fraunces({
  variable: "--font-fraunces",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  style: ["normal", "italic"],
});

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const italiana = Italiana({
  variable: "--font-italiana",
  subsets: ["latin"],
  weight: "400",
});

const syne = Syne({
  variable: "--font-syne",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3005"),
  title: {
    default: `${siteConfig.name} — ${siteConfig.positioning}`,
    template: `%s — ${siteConfig.name}`,
  },
  description: siteConfig.description,
  // Maquette de démonstration : jamais indexée tant que SITE_MODE ne vaut pas "production".
  robots: isDemo() ? { index: false, follow: false } : undefined,
  openGraph: {
    title: `${siteConfig.name} — ${siteConfig.positioning}`,
    description: siteConfig.description,
    locale: "fr_FR",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="fr"
      className={`${fraunces.variable} ${manrope.variable} ${italiana.variable} ${syne.variable} h-full antialiased`}
      suppressHydrationWarning
    >
      <body className="min-h-full flex flex-col bg-sable text-ink bg-noise" suppressHydrationWarning>
        <SmoothScroll>
          <PageTransition>
            <Header />
            <main className="flex-1 pb-20 lg:pb-0">{children}</main>
            <Footer />
          </PageTransition>
          <DemoNotice />
        </SmoothScroll>
      </body>
    </html>
  );
}
