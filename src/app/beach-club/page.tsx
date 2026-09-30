import type { Metadata } from "next";
import ExperienceHero from "@/components/sections/ExperienceHero";
import ExperienceHighlights from "@/components/sections/ExperienceHighlights";
import GalleryStrip from "@/components/sections/GalleryStrip";
import CTABand from "@/components/ui/CTABand";
import { beachClub } from "@/lib/content/experiences";

export const metadata: Metadata = {
  title: beachClub.title,
  description: beachClub.intro,
};

export default function BeachClubPage() {
  return (
    <>
      <ExperienceHero experience={beachClub} />
      <ExperienceHighlights highlights={beachClub.highlights} />
      <GalleryStrip category="beach-club" />
      <CTABand
        title="Une journée face à l'océan"
        body="Profitez du beach club le temps d'un séjour ou d'une journée d'exception."
        ctaLabel="Réserver un pavillon"
        ctaHref="/reservation"
      />
    </>
  );
}
