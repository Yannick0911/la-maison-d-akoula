import type { Metadata } from "next";
import { Italiana, Syne } from "next/font/google";

// Atelier de recherche : accessible par son URL, hors navigation, jamais indexé (même en production).
export const metadata: Metadata = {
  title: "Atelier",
  robots: { index: false, follow: false },
};

// Polices du lab auto-hébergées par next/font (plus d'@import bloquant vers fonts.googleapis.com).
const italiana = Italiana({ variable: "--font-italiana", subsets: ["latin"], weight: "400" });
const syne = Syne({ variable: "--font-syne", subsets: ["latin"] }); // police variable : un seul fichier

export default function LabLayout({ children }: { children: React.ReactNode }) {
  return <div className={`${italiana.variable} ${syne.variable}`}>{children}</div>;
}
