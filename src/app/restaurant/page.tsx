import type { Metadata } from "next";
import ExperienceHero from "@/components/sections/ExperienceHero";
import ExperienceHighlights from "@/components/sections/ExperienceHighlights";
import GalleryStrip from "@/components/sections/GalleryStrip";
import CTABand from "@/components/ui/CTABand";
import { restaurant } from "@/lib/content/experiences";

export const metadata: Metadata = {
  title: restaurant.title,
  description: restaurant.intro,
};

export default function RestaurantPage() {
  return (
    <>
      <ExperienceHero experience={restaurant} />
      <ExperienceHighlights highlights={restaurant.highlights} />
      <GalleryStrip category="restaurant" />
      <CTABand
        title="Une table pour votre prochain séjour"
        body="Réservez votre pavillon ou contactez-nous pour un dîner privé sur la lagune."
        ctaLabel="Réserver un pavillon"
        ctaHref="/reservation"
      />
    </>
  );
}
