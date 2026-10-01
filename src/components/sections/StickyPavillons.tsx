"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { rooms, PRICE_RANGE_XOF } from "@/lib/content/rooms";
import { formatPrice } from "@/lib/currency";
import MagneticButton from "@/components/ui/MagneticButton";

export default function StickyPavillons() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (typeof window === "undefined" || !containerRef.current) return;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReducedMotion) return;

    gsap.registerPlugin(ScrollTrigger);

    const el = containerRef.current;
    const cards = el.querySelectorAll<HTMLDivElement>(".sticky-room-card");

    const ctx = gsap.context(() => {
      // For each card, as the next card scrolls over it, scale it down slightly
      cards.forEach((card, index) => {
        if (index < cards.length - 1) {
          gsap.to(card, {
            scale: 0.94,
            opacity: 0.85,
            ease: "power2.out",
            scrollTrigger: {
              trigger: cards[index + 1],
              start: "top 75%",
              end: "top 25%",
              scrub: true,
            },
          });
        }
      });
    }, el);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={containerRef}
      className="relative bg-[#F4EFEA] py-24 px-6 lg:px-12"
      aria-label="Pavillons & Suites d'exception"
    >
      <div className="mx-auto max-w-7xl mb-16 text-center">
        <span className="text-xs uppercase tracking-[0.25em] font-semibold text-[#C46849]">
          Demeures Singulières
        </span>
        <h2 className="mt-3 font-display text-4xl sm:text-5xl text-[#211D1A]">
          Pavillons & Suites d&apos;exception
        </h2>
        <p className="mt-4 font-serif italic text-lg sm:text-xl text-[#211D1A]/70 max-w-2xl mx-auto">
          Chaque espace a été sculpté pour prolonger la nature environnante
        </p>
      </div>

      {/* Stacking Cards Container */}
      <div className="mx-auto max-w-5xl space-y-12 pb-16">
        {rooms.map((room, index) => (
          <div
            key={room.slug}
            style={{
              top: `${90 + index * 12}px`,
            }}
            className="sticky-room-card sticky rounded-3xl bg-[#FBF8F4] border border-[#211D1A]/10 p-6 sm:p-10 shadow-xl overflow-hidden will-change-transform"
          >
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              {/* Image Column */}
              <div className="lg:col-span-7 relative aspect-[16/10] sm:aspect-[16/9] rounded-2xl overflow-hidden">
                <Image
                  src={`/images/${room.image}`}
                  alt={room.name}
                  fill
                  sizes="(min-width: 1024px) 60vw, 100vw"
                  className="object-cover transition-transform duration-700 hover:scale-105"
                />
                <div className="absolute top-4 left-4 bg-[#211D1A]/70 backdrop-blur-md px-3.5 py-1.5 rounded-full text-white text-[11px] font-mono tracking-widest uppercase">
                  0{index + 1} / 0{rooms.length}
                </div>
              </div>

              {/* Text & Specs Column */}
              <div className="lg:col-span-5 flex flex-col justify-between space-y-6">
                <div>
                  <span className="text-[11px] uppercase tracking-[0.2em] font-semibold text-[#1E4348]">
                    Jusqu&apos;à {room.maxGuests} invités
                  </span>
                  <h3 className="mt-2 font-display text-2xl sm:text-3xl text-[#211D1A]">
                    {room.name}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-[#211D1A]/80">
                    {room.description}
                  </p>
                </div>

                {/* Amenities pills */}
                <div className="flex flex-wrap gap-2">
                  {room.amenities.map((amenity) => (
                    <span
                      key={amenity}
                      className="text-[11px] font-medium tracking-wide bg-[#F4EFEA] border border-[#211D1A]/10 px-3 py-1 rounded-full text-[#211D1A]/80"
                    >
                      {amenity}
                    </span>
                  ))}
                </div>

                {/* Pricing & CTA */}
                <div className="pt-4 border-t border-[#211D1A]/10 flex items-center justify-between">
                  <div>
                    <span className="text-[10px] uppercase tracking-wider text-[#211D1A]/60 block">
                      Tarif estimé / nuit, selon pavillon
                    </span>
                    <span className="font-serif text-xl sm:text-2xl font-bold text-[#C46849]">
                      {formatPrice(PRICE_RANGE_XOF.min, "XOF")} – {formatPrice(PRICE_RANGE_XOF.max, "XOF")}
                    </span>
                  </div>

                  <MagneticButton>
                    <Link
                      href={`/reservation?room=${room.slug}`}
                      className="inline-flex items-center justify-center bg-[#C46849] px-6 py-2.5 text-xs uppercase tracking-[0.16em] font-medium text-white hover:bg-[#a8503a] transition-colors shadow-sm"
                    >
                      Réserver
                    </Link>
                  </MagneticButton>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
