import type { Metadata } from "next";
import ExperienceHero from "@/components/sections/ExperienceHero";
import ExperienceHighlights from "@/components/sections/ExperienceHighlights";
import GalleryStrip from "@/components/sections/GalleryStrip";
import StatRow from "@/components/ui/StatRow";
import CTABand from "@/components/ui/CTABand";
import { events } from "@/lib/content/experiences";

export const metadata: Metadata = {
  title: events.title,
  description: events.intro,
};

const stats = [
  { value: "500", label: "personnes, capacité maximale" },
  { value: "4", label: "adresses du groupe" },
  { value: "5★", label: "Palace d'Assinie-Mafia" },
];

export default function EvenementsPage() {
  return (
    <>
      <ExperienceHero experience={events} />
      <section className="mx-auto max-w-4xl px-6 pt-16 lg:px-10">
        <StatRow items={stats} />
      </section>
      <ExperienceHighlights highlights={events.highlights} />
      <GalleryStrip category="evenements" />
      <CTABand
        title="Organisons votre événement"
        body="Mariage, séminaire ou retraite : parlons de votre projet et de vos dates."
        ctaLabel="Faire une demande"
        ctaHref="/contact"
      />
    </>
  );
}
