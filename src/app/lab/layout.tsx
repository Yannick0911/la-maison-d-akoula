import type { Metadata } from "next";

// Atelier de recherche : accessible par son URL, hors navigation, jamais indexé (même en production).
export const metadata: Metadata = {
  title: "Atelier",
  robots: { index: false, follow: false },
};

export default function LabLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
