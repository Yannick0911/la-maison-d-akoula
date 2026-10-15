import type { Metadata } from "next";
import SectionHeading from "@/components/ui/SectionHeading";
import BookingForm from "@/components/booking/BookingForm";

export const metadata: Metadata = {
  title: "Réservation",
  description: "Réservez votre pavillon à La Maison d'Akoula en quelques étapes.",
};

export default async function ReservationPage({
  searchParams,
}: {
  searchParams: Promise<{ room?: string }>;
}) {
  const { room } = await searchParams;

  return (
    <section className="mx-auto max-w-2xl px-6 py-20 lg:px-10">
      <SectionHeading
        as="h1"
        eyebrow="Réservation"
        title="Réservez votre séjour à La Maison d'Akoula"
        subtitle="Sélectionnez votre pavillon, vos dates et votre devise, puis envoyez votre demande pré-remplie par WhatsApp : notre équipe vous répond pour confirmer."
        align="center"
      />

      <div className="mt-12">
        <BookingForm initialRoomSlug={room} />
      </div>
    </section>
  );
}
