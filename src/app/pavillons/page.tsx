import type { Metadata } from "next";
import SectionHeading from "@/components/ui/SectionHeading";
import RoomCard from "@/components/sections/RoomCard";
import CTABand from "@/components/ui/CTABand";
import { rooms } from "@/lib/content/rooms";

export const metadata: Metadata = {
  title: "Pavillons & Suites",
  description:
    "Découvrez les pavillons et suites de La Maison d'Akoula, entre lagune et océan à Assinie-Mafia.",
};

export default function PavillonsPage() {
  return (
    <>
      <section className="mx-auto max-w-7xl px-6 py-20 lg:px-10">
        <SectionHeading
          as="h1"
          eyebrow="Pavillons & Suites"
          title="Des demeures pensées pour le temps long"
          subtitle="Chaque pavillon Akoula offre un rapport intime à la lagune ou à l'océan, dans un confort résolument contemporain."
        />

        <p className="mt-6 text-sm text-ink/70">
          Noms, capacités et équipements des pavillons : contenu provisoire, à confirmer avec la
          Maison avant la mise en ligne.
        </p>

        <div className="mt-10 grid gap-8 lg:grid-cols-2">
          {rooms.map((room) => (
            <RoomCard key={room.slug} room={room} />
          ))}
        </div>
      </section>

      <CTABand
        title="Prêt à réserver votre séjour ?"
        body="Choisissez vos dates et votre devise, puis envoyez votre demande pré-remplie par WhatsApp."
        ctaLabel="Commencer ma réservation"
        ctaHref="/reservation"
      />
    </>
  );
}
