"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { rooms } from "@/lib/content/rooms";
import { formatPrice } from "@/lib/currency";
import MagneticButton from "@/components/ui/MagneticButton";

export default function PinnedPavillons() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const leftColRef = useRef<HTMLDivElement>(null);
  const rightColRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (typeof window === "undefined" || !sectionRef.current) return;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    const isMobile = window.innerWidth < 1024;

    if (prefersReducedMotion || isMobile) return;

    gsap.registerPlugin(ScrollTrigger);

    const ctx = gsap.context(() => {
      // Pin the left column while the right column cards scroll
      ScrollTrigger.create({
        trigger: sectionRef.current,
        start: "top top+=100",
        end: () => `+=${rightColRef.current?.offsetHeight ? rightColRef.current.offsetHeight - 500 : 800}`,
        pin: leftColRef.current,
        pinSpacing: false,
      });

      // Differential parallax on pavilion images
      const images = sectionRef.current?.querySelectorAll(".card-parallax-img");
      images?.forEach((img) => {
        gsap.fromTo(
          img,
          { yPercent: -12, scale: 1.08 },
          {
            yPercent: 12,
            scale: 1.0,
            ease: "none",
            scrollTrigger: {
              trigger: img.parentElement,
              start: "top bottom",
              end: "bottom top",
              scrub: 1,
            },
          }
        );
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative max-w-7xl mx-auto px-6 lg:px-12 py-24 md:py-32"
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
        {/* Left Pinned Column */}
        <div ref={leftColRef} className="lg:col-span-5 will-change-transform">
          <span className="text-xs uppercase tracking-[0.25em] text-[#C46849] font-medium block mb-4">
            Pavillons & Suites Privatives
          </span>
          <h2 className="font-serif text-3xl md:text-5xl text-stone-900 leading-tight mb-6">
            Sanctuaires d&apos;art entre lagune et océan.
          </h2>
          <p className="text-stone-600 font-light leading-relaxed mb-8">
            Chaque pavillon est conçu comme une galerie vivante, mêlant architecture épurée, bois précieux et terrasses ouvertes sur la lumière d&apos;Assinie-Mafia.
          </p>
          <div className="space-y-4 mb-10 text-sm text-stone-500">
            <div className="flex items-center gap-3">
              <span className="w-2 h-2 rounded-full bg-[#2C5D63]" />
              <span>Piscines privées & terrasses solaires</span>
            </div>
            <div className="flex items-center gap-3">
              <span className="w-2 h-2 rounded-full bg-[#C46849]" />
              <span>Service de conciergerie & majordome dédié</span>
            </div>
            <div className="flex items-center gap-3">
              <span className="w-2 h-2 rounded-full bg-[#EACB6E]" />
              <span>Traversées lagunaires exclusives</span>
            </div>
          </div>
          <MagneticButton>
            <Link
              href="/pavillons"
              className="inline-flex items-center justify-center px-8 py-3.5 bg-stone-900 text-[#F4EFEA] hover:bg-[#C46849] transition-colors rounded-none text-xs uppercase tracking-[0.2em] font-medium"
            >
              Découvrir les 4 pavillons
            </Link>
          </MagneticButton>
        </div>

        {/* Right Scrolling Column with differential cards */}
        <div ref={rightColRef} className="lg:col-span-7 space-y-16">
          {rooms.map((room, idx) => (
            <div
              key={room.slug}
              className="group relative bg-white border border-stone-200/70 p-6 md:p-8 overflow-hidden shadow-sm hover:shadow-md transition-shadow"
            >
              <div className="relative aspect-[16/10] overflow-hidden mb-6 bg-stone-100">
                <Image
                  src={`/images/${room.image}`}
                  alt={room.name}
                  fill
                  className="card-parallax-img object-cover will-change-transform group-hover:scale-105 transition-transform duration-700"
                  sizes="(max-width: 1024px) 100vw, 50vw"
                />
                <div className="absolute top-4 right-4 bg-stone-900/80 backdrop-blur-md px-3.5 py-1.5 text-xs text-[#F4EFEA] uppercase tracking-wider">
                  Dès {formatPrice(room.priceFromXOF, "XOF")} / nuit
                </div>
              </div>
              <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
                <div>
                  <span className="text-xs uppercase tracking-widest text-stone-400 block mb-1">
                    0{idx + 1} · {room.maxGuests} personnes max
                  </span>
                  <h3 className="font-serif text-2xl text-stone-900 mb-2">
                    {room.name}
                  </h3>
                  <p className="text-stone-600 text-sm font-light max-w-md">
                    {room.description}
                  </p>
                </div>
                <Link
                  href={`/reservation?room=${room.slug}`}
                  className="inline-flex items-center gap-2 text-xs uppercase tracking-wider text-[#C46849] font-medium hover:text-stone-900 transition-colors"
                >
                  <span>Réserver</span>
                  <span aria-hidden="true">&rarr;</span>
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
