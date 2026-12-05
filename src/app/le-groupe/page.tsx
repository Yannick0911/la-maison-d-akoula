import type { Metadata } from "next";
import Image from "next/image";
import SectionHeading from "@/components/ui/SectionHeading";
import CTABand from "@/components/ui/CTABand";
import { properties, founders, akwaba } from "@/lib/content/properties";

export const metadata: Metadata = {
  title: "Le Groupe Akoula",
  description:
    "Akoula Amon Chauvin-Buthaud et Renaud Chauvin-Buttet, fondateurs du Groupe Akoula : La Maison d'Akoula, La Cocoteraie, Akoula Kan et Akoula Home.",
};

export default function LeGroupePage() {
  return (
    <>
      <section className="mx-auto max-w-4xl px-6 py-20 text-center lg:px-10">
        <SectionHeading
          as="h1"
          eyebrow="Notre histoire"
          title="Un palace d'art et d'art de vivre à Assinie-Mafia"
          align="center"
        />
        <p className="mx-auto mt-6 max-w-2xl text-lg text-ink/80">
          {akwaba.paragraphs[0]}
        </p>

        <div className="mt-10 flex flex-col items-center justify-center gap-6 sm:flex-row sm:gap-16">
          {founders.map((founder) => (
            <div key={founder.name}>
              <p className="font-display text-lg text-ink">{founder.name}</p>
              <p className="text-sm text-ink/70">{founder.role}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 pb-24 lg:px-10">
        <div className="space-y-16">
          {properties.map((property, index) => (
            <div
              id={property.slug}
              key={property.slug}
              className="grid scroll-mt-24 gap-8 lg:grid-cols-2 lg:items-center"
            >
              <div className={index % 2 === 1 ? "lg:order-2" : undefined}>
                <div className="relative aspect-[4/3] overflow-hidden rounded-3xl">
                  <Image
                    src={`/images/${property.slug}.jpg`}
                    alt={property.name}
                    fill
                    sizes="(min-width: 1024px) 50vw, 100vw"
                    className="object-cover"
                  />
                </div>
              </div>
              <div>
                <h2 className="font-display text-2xl text-ink">{property.name}</h2>
                <p className="mt-2 text-sm font-medium text-terracotta-deep">
                  {property.tagline}
                </p>
                <p className="mt-4 text-ink/70">{property.description}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      <CTABand
        title="Vivez l'expérience Akoula"
        body="Réservez votre séjour dans l'une de nos quatre adresses à Assinie."
        ctaLabel="Réserver un pavillon"
        ctaHref="/reservation"
      />
    </>
  );
}
