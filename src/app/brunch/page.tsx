import type { Metadata } from "next";
import ExperienceHero from "@/components/sections/ExperienceHero";
import ExperienceHighlights from "@/components/sections/ExperienceHighlights";
import CTABand from "@/components/ui/CTABand";
import { brunch } from "@/lib/content/experiences";

export const metadata: Metadata = {
  title: brunch.title,
  description: brunch.intro,
};

export default function BrunchPage() {
  return (
    <>
      <ExperienceHero experience={brunch} />
      <ExperienceHighlights highlights={brunch.highlights} />
      <CTABand
        title="Réservez votre table pour le brunch"
        body="Places limitées chaque dimanche — contactez notre équipe pour réserver votre table ou organiser un groupe."
        ctaLabel="Nous contacter"
        ctaHref="/contact"
      />
    </>
  );
}
