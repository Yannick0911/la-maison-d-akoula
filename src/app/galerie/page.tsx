import type { Metadata } from "next";
import SectionHeading from "@/components/ui/SectionHeading";
import GalleryGrid from "@/components/sections/GalleryGrid";

export const metadata: Metadata = {
  title: "Galerie",
  description: "La Maison d'Akoula en images : lagune, pavillons, restaurant, beach club et événements.",
};

export default function GaleriePage() {
  return (
    <section className="mx-auto max-w-7xl px-6 py-20 lg:px-10">
      <SectionHeading
        as="h1"
        eyebrow="Galerie"
        title="La Maison d'Akoula en images"
        align="center"
      />
      <div className="mt-12">
        <GalleryGrid />
      </div>
    </section>
  );
}
