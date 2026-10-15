import Image from "next/image";
import Link from "next/link";
import type { Room } from "@/lib/content/rooms";
import { PRICE_RANGE_XOF } from "@/lib/content/rooms";
import { formatPrice } from "@/lib/currency";
import Reveal from "@/components/ui/Reveal";

export default function RoomCard({ room }: { room: Room }) {
  return (
    <Reveal variant="fade-up">
      <article className="group overflow-hidden border border-stone-200/70 bg-white transition-all duration-500 hover:shadow-lg">
        <div className="relative aspect-[16/10] overflow-hidden bg-stone-100">
          <Image
            src={`/images/${room.image}`}
            alt={room.name}
            fill
            sizes="(min-width: 1024px) 50vw, 100vw"
            className="object-cover transition-transform duration-700 group-hover:scale-105"
          />
          <div className="absolute top-4 right-4 bg-stone-950/75 backdrop-blur-md px-3.5 py-1.5 text-xs uppercase tracking-wider text-[#F4EFEA]">
            Tarif à confirmer
          </div>
        </div>

        <div className="p-7">
          <div className="flex items-center justify-between gap-4 mb-2">
            <h3 className="font-serif text-2xl text-stone-900">{room.name}</h3>
            <span className="text-xs uppercase tracking-widest text-stone-600">
              {room.maxGuests} pers.
            </span>
          </div>
          <p className="text-sm font-light text-stone-600 leading-relaxed">
            {room.description}
          </p>

          <ul className="mt-5 flex flex-wrap gap-2">
            {room.amenities.map((amenity) => (
              <li
                key={amenity}
                className="bg-stone-100 px-3 py-1 text-xs text-stone-600 font-medium tracking-wide"
              >
                {amenity}
              </li>
            ))}
          </ul>

          <div className="mt-8 flex items-center justify-between pt-5 border-t border-stone-100">
            <div>
              <p className="text-[11px] uppercase tracking-widest text-stone-600 font-medium">
                Tarif estimé / nuit, selon pavillon
              </p>
              <p className="font-serif text-lg text-terracotta-deep">
                {formatPrice(PRICE_RANGE_XOF.min, "XOF")} – {formatPrice(PRICE_RANGE_XOF.max, "XOF")}
              </p>
            </div>
            <Link
              href={`/reservation?room=${room.slug}`}
              className="inline-flex items-center justify-center min-h-[44px] bg-terracotta-deep px-6 py-2.5 text-xs uppercase tracking-[0.18em] font-medium text-sable hover:bg-cocoa transition-colors"
            >
              Réserver ce pavillon
            </Link>
          </div>
        </div>
      </article>
    </Reveal>
  );
}
