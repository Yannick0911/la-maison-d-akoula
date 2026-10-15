"use client";

import { useMemo, useState } from "react";
import { rooms, PRICE_RANGE_XOF } from "@/lib/content/rooms";
import { convertPrice, formatPrice, type CurrencyCode } from "@/lib/currency";
import { validateStayDates, validateGuestCount } from "@/lib/booking-validation";
import CurrencySelector from "@/components/booking/CurrencySelector";
import { bookingMessage } from "@/lib/booking-message";
import { waHref } from "@/lib/contact";
import { siteConfig } from "@/lib/content/site";

const MS_PER_NIGHT = 1000 * 60 * 60 * 24;

export default function BookingForm({ initialRoomSlug }: { initialRoomSlug?: string }) {
  const [step, setStep] = useState<1 | 2 | 3 | 4>(1);
  const [roomSlug, setRoomSlug] = useState(
    rooms.find((room) => room.slug === initialRoomSlug)?.slug ?? rooms[0].slug
  );
  const [checkIn, setCheckIn] = useState("");
  const [checkOut, setCheckOut] = useState("");
  const [guests, setGuests] = useState(2);
  const [currency, setCurrency] = useState<CurrencyCode>("XOF");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [stepOneError, setStepOneError] = useState<string | null>(null);

  const room = rooms.find((item) => item.slug === roomSlug) ?? rooms[0];

  const nights = useMemo(() => {
    if (!checkIn || !checkOut) return 0;
    const diff = new Date(checkOut).getTime() - new Date(checkIn).getTime();
    return Math.max(0, Math.round(diff / MS_PER_NIGHT));
  }, [checkIn, checkOut]);

  const totalMinXOF = nights * PRICE_RANGE_XOF.min;
  const totalMaxXOF = nights * PRICE_RANGE_XOF.max;
  const estimate = `${formatPrice(convertPrice(totalMinXOF, currency), currency)} – ${formatPrice(convertPrice(totalMaxXOF, currency), currency)}`;
  const whatsapp = waHref(
    siteConfig.contact.phone,
    bookingMessage({ roomName: room.name, checkIn, checkOut, nights, guests, estimate, name, email, phone })
  );

  function handleStepOneSubmit(event: React.FormEvent) {
    event.preventDefault();
    const dateError = validateStayDates(new Date(checkIn), new Date(checkOut));
    const guestError = validateGuestCount(guests, room.maxGuests);
    const error = dateError ?? guestError;
    setStepOneError(error);
    if (!error) setStep(2);
  }

  // Rien n'est envoyé par ce site : la demande part quand le visiteur l'envoie depuis WhatsApp.
  function handleStepThreeSubmit(event: React.FormEvent) {
    event.preventDefault();
    if (whatsapp) window.open(whatsapp, "_blank", "noopener,noreferrer");
    setStep(4);
  }

  if (step === 4) {
    return (
      <div className="rounded-2xl border border-azur/20 bg-ivory p-10 text-center">
        {whatsapp ? (
          <>
            <h2 className="font-display text-2xl text-ink">Votre demande est prête dans WhatsApp</h2>
            <p className="mt-4 text-ink/70">
              WhatsApp s&apos;ouvre avec votre demande pré-remplie ({room.name}, du {checkIn} au{" "}
              {checkOut}). Envoyez-la pour la transmettre à notre équipe : tant qu&apos;elle
              n&apos;est pas envoyée, rien ne nous parvient.
            </p>
            <a
              href={whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 inline-flex items-center justify-center rounded-full bg-terracotta-deep px-6 py-3 text-sm font-semibold text-ivory hover:bg-cocoa"
            >
              Rouvrir WhatsApp
            </a>
          </>
        ) : (
          <>
            <h2 className="font-display text-2xl text-ink">Démonstration</h2>
            <p className="mt-4 text-ink/70">
              En version finale, ce bouton transmettra votre demande à l&apos;équipe. Aucune
              demande n&apos;a été envoyée.
            </p>
          </>
        )}
        <p className="mt-4 text-sm text-ink/70">
          Le règlement se fait avec notre équipe, aucun paiement n&apos;est prélevé sur ce site.
        </p>
      </div>
    );
  }

  return (
    <div className="rounded-2xl border border-ink/10 bg-ivory p-8 sm:p-10">
      <ol className="mb-8 flex gap-4 text-sm font-medium text-ink/70">
        <li className={step >= 1 ? "text-terracotta-deep" : undefined}>1. Séjour</li>
        <li className={step >= 2 ? "text-terracotta-deep" : undefined}>2. Estimation</li>
        <li className={step >= 3 ? "text-terracotta-deep" : undefined}>3. Coordonnées</li>
      </ol>

      {step === 1 && (
        <form onSubmit={handleStepOneSubmit} className="space-y-6">
          <div>
            <label className="block text-sm font-medium text-ink/70" htmlFor="room">
              Pavillon
            </label>
            <select
              id="room"
              value={roomSlug}
              onChange={(event) => setRoomSlug(event.target.value)}
              className="mt-2 w-full rounded-lg border border-ink/15 bg-ivory px-4 py-3 text-sm"
            >
              {rooms.map((item) => (
                <option key={item.slug} value={item.slug}>
                  {item.name} — jusqu&apos;à {item.maxGuests} personnes
                </option>
              ))}
            </select>
          </div>

          <div className="grid gap-6 sm:grid-cols-2">
            <div>
              <label className="block text-sm font-medium text-ink/70" htmlFor="checkin">
                Arrivée
              </label>
              <input
                id="checkin"
                type="date"
                required
                value={checkIn}
                onChange={(event) => setCheckIn(event.target.value)}
                className="mt-2 w-full rounded-lg border border-ink/15 bg-ivory px-4 py-3 text-sm"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-ink/70" htmlFor="checkout">
                Départ
              </label>
              <input
                id="checkout"
                type="date"
                required
                value={checkOut}
                onChange={(event) => setCheckOut(event.target.value)}
                className="mt-2 w-full rounded-lg border border-ink/15 bg-ivory px-4 py-3 text-sm"
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-ink/70" htmlFor="guests">
              Voyageurs
            </label>
            <input
              id="guests"
              type="number"
              min={1}
              max={room.maxGuests}
              required
              value={guests}
              onChange={(event) => setGuests(Number(event.target.value))}
              className="mt-2 w-full rounded-lg border border-ink/15 bg-ivory px-4 py-3 text-sm"
            />
          </div>

          {stepOneError && (
            <p className="text-sm font-medium text-terracotta-deep">{stepOneError}</p>
          )}

          <button
            type="submit"
            className="w-full rounded-full bg-terracotta-deep px-6 py-3 text-sm font-semibold text-ivory hover:bg-cocoa"
          >
            Continuer
          </button>
        </form>
      )}

      {step === 2 && (
        <div className="space-y-6">
          <div className="flex items-center justify-between">
            <p className="text-sm font-medium text-ink/70">Devise</p>
            <CurrencySelector value={currency} onChange={setCurrency} />
          </div>

          <div className="rounded-xl bg-sable p-6">
            <p className="text-sm text-ink/70">
              {room.name} · {nights} nuit{nights > 1 ? "s" : ""} · {guests} voyageur
              {guests > 1 ? "s" : ""}
            </p>
            <p className="mt-2 font-display text-3xl text-terracotta-deep">
              {estimate}
            </p>
            <p className="mt-1 text-xs text-ink/70">
              Fourchette estimée selon pavillon (brief client) — tarif exact à confirmer par notre équipe.
            </p>
          </div>

          <div className="flex gap-4">
            <button
              type="button"
              onClick={() => setStep(1)}
              className="flex-1 rounded-full border border-ink/20 px-6 py-3 text-sm font-semibold text-ink/70"
            >
              Retour
            </button>
            <button
              type="button"
              onClick={() => setStep(3)}
              className="flex-1 rounded-full bg-terracotta-deep px-6 py-3 text-sm font-semibold text-ivory hover:bg-cocoa"
            >
              Continuer
            </button>
          </div>
        </div>
      )}

      {step === 3 && (
        <form onSubmit={handleStepThreeSubmit} className="space-y-6">
          <div>
            <label className="block text-sm font-medium text-ink/70" htmlFor="name">
              Nom complet
            </label>
            <input
              id="name"
              type="text"
              required
              value={name}
              onChange={(event) => setName(event.target.value)}
              className="mt-2 w-full rounded-lg border border-ink/15 bg-ivory px-4 py-3 text-sm"
            />
          </div>
          <div className="grid gap-6 sm:grid-cols-2">
            <div>
              <label className="block text-sm font-medium text-ink/70" htmlFor="email">
                Email
              </label>
              <input
                id="email"
                type="email"
                required
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                className="mt-2 w-full rounded-lg border border-ink/15 bg-ivory px-4 py-3 text-sm"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-ink/70" htmlFor="phone">
                Téléphone
              </label>
              <input
                id="phone"
                type="tel"
                required
                value={phone}
                onChange={(event) => setPhone(event.target.value)}
                className="mt-2 w-full rounded-lg border border-ink/15 bg-ivory px-4 py-3 text-sm"
              />
            </div>
          </div>

          <div className="flex gap-4">
            <button
              type="button"
              onClick={() => setStep(2)}
              className="flex-1 rounded-full border border-ink/20 px-6 py-3 text-sm font-semibold text-ink/70"
            >
              Retour
            </button>
            <button
              type="submit"
              className="flex-1 rounded-full bg-terracotta-deep px-6 py-3 text-sm font-semibold text-ivory hover:bg-cocoa"
            >
              Préparer ma demande WhatsApp
            </button>
          </div>
        </form>
      )}
    </div>
  );
}
