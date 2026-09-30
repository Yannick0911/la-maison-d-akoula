import Hero from "@/components/sections/Hero";
import Akwaba from "@/components/sections/Akwaba";
import PinnedPavillons from "@/components/sections/PinnedPavillons";
import Pillars from "@/components/sections/Pillars";
import ExperienceTeasers from "@/components/sections/ExperienceTeasers";
import PressStrip from "@/components/sections/PressStrip";
import MarqueeScrub from "@/components/ui/MarqueeScrub";
import StatRow from "@/components/ui/StatRow";
import CTABand from "@/components/ui/CTABand";
import Reveal from "@/components/ui/Reveal";

const stats = [
  { value: "5 Étoiles", label: "Palace d'Assinie" },
  { value: "4 Maisons", label: "Groupe Akoula" },
  { value: "500 Invités", label: "Capacité réceptive" },
  { value: "+47k Membres", label: "Communauté esthète" },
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

export default function Home() {
  return (
    <>
      <Hero />
      <PressStrip />

      <Reveal>
        <Akwaba />
      </Reveal>

      <MarqueeScrub items={marqueeItems} speed={1.1} />

      <PinnedPavillons />

      <section className="max-w-7xl mx-auto px-6 lg:px-12 py-12">
        <StatRow items={stats} />
      </section>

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
