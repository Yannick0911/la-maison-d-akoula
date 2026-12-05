import type { Metadata } from "next";
import Hero from "@/components/sections/Hero";
import Akwaba from "@/components/sections/Akwaba";
import TextMaskZoom from "@/components/sections/TextMaskZoom";
import StickyPavillons from "@/components/sections/StickyPavillons";
import LagoonDepthSection from "@/components/sections/LagoonDepthSection";
import Pillars from "@/components/sections/Pillars";
import ExperienceTeasers from "@/components/sections/ExperienceTeasers";
import PressStrip from "@/components/sections/PressStrip";
import MarqueeScrub from "@/components/ui/MarqueeScrub";
import StatRow from "@/components/ui/StatRow";
import CTABand from "@/components/ui/CTABand";
import Reveal from "@/components/ui/Reveal";

export const metadata: Metadata = {
  title: "Vitrine Classique",
  description:
    "Présentation complète des pavillons, gastronomie et réceptions de La Maison d'Akoula.",
};

const stats = [
  { value: "5 Étoiles", label: "Palace d'Assinie" },
  { value: "4 Maisons", label: "Groupe Akoula" },
  { value: "500 Invités", label: "Capacité réceptive" },
  { value: "+47k Abonnés", label: "Sur nos réseaux" },
];

const marqueeItems = [
  "La Maison d'Akoula",
  "Le Palace d'Assinie-Mafia",
  "Lagune & Océan",
  "Art de Vivre Solaire",
  "Pavillons d'Exception",
  "Gastronomie Vivante",
  "Plage & Cocoteraie",
];

export default function VitrineClassiquePage() {
  return (
    <>
      <Hero />
      <PressStrip />

      <Reveal>
        <Akwaba />
      </Reveal>

      {/* Technique #9 (V10) : Texte-Masque Vidéo / Photo avec Zoom-Through */}
      <TextMaskZoom />

      <MarqueeScrub items={marqueeItems} speed={1.1} />

      {/* Technique #4 (V16) : Cartes empilées collantes (Sticky Stacking) */}
      <StickyPavillons />

      <section className="max-w-7xl mx-auto px-6 lg:px-12 py-12">
        <StatRow items={stats} />
      </section>

      {/* Technique #11 (I28) : Profondeur Typographique & Direction Anti-IA */}
      <LagoonDepthSection />

      <Reveal>
        <Pillars />
      </Reveal>

      <Reveal>
        <ExperienceTeasers />
      </Reveal>

      <CTABand
        title="Mariages, séminaires, retraites d'exception"
        body="Vivez vos plus beaux moments au cœur d'un domaine préservé reliant les eaux douces de la lagune et la puissance de l'océan Atlantique."
        ctaLabel="Organiser un événement"
        ctaHref="/evenements"
      />
    </>
  );
}
