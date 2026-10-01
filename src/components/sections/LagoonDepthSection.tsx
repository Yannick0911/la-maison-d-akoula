"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import RotatingSeal from "@/components/ui/RotatingSeal";
import MagneticButton from "@/components/ui/MagneticButton";

export default function LagoonDepthSection() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const backTextRef = useRef<HTMLDivElement>(null);
  const frontImageRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (typeof window === "undefined" || !sectionRef.current) return;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReducedMotion) return;

    gsap.registerPlugin(ScrollTrigger);

    const ctx = gsap.context(() => {
      // Differential parallax: back text moves slower, foreground card moves faster
      gsap.to(backTextRef.current, {
        yPercent: -25,
        ease: "none",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top bottom",
          end: "bottom top",
          scrub: 1.2,
        },
      });

      gsap.to(frontImageRef.current, {
        yPercent: 12,
        ease: "none",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top bottom",
          end: "bottom top",
          scrub: 0.8,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative overflow-hidden bg-[#F0EDE4] py-32 px-6 lg:px-12 select-none"
    >
      {/* Background Monumental Typography Layer (Technique #11) */}
      <div
        ref={backTextRef}
        className="pointer-events-none absolute inset-x-0 top-12 text-center will-change-transform opacity-15"
        aria-hidden="true"
      >
        <span className="font-display font-black text-[22vw] leading-none uppercase tracking-tighter text-[#004741]">
          PALACE
        </span>
      </div>

      <div className="relative mx-auto max-w-7xl">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
          {/* Left Column: Editorial & Storytelling */}
          <div className="lg:col-span-6 z-20">
            <span className="inline-flex items-center gap-2 rounded-full border border-[#C46849]/30 bg-[#F4EFEA] px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.2em] text-[#C46849]">
              Palace d&apos;exception • Assinie
            </span>

            <h2 className="mt-6 font-display text-4xl sm:text-5xl lg:text-6xl text-[#211D1A] leading-[1.12]">
              L&apos;art de vivre solaire,{" "}
              <span className="italic font-normal text-[#004741]">
                entre ciel et eaux
              </span>
            </h2>

            <p className="mt-6 text-base sm:text-lg leading-relaxed text-[#211D1A]/80 max-w-lg">
              Conçu comme un havre de sérénité brute et précieuse, La Maison d&apos;Akoula
              réinvente le luxe ivoirien. Une architecture aux essences locales,
              baignée par la brise marine et bercée par le miroir de la lagune.
            </p>

            {/* Note éditoriale & Signature */}
            <div className="mt-8 border-l-2 border-[#C46849] pl-5 py-1">
              <p className="font-serif italic text-lg sm:text-xl text-[#6F4E37]">
                « Ici, chaque coucher de soleil sur la lagune est une cérémonie silencieuse. »
              </p>
              <p className="mt-2 text-xs uppercase tracking-widest text-[#211D1A]/60 font-sans">
                — Direction de La Maison d&apos;Akoula
              </p>
            </div>

            <div className="mt-10 flex flex-wrap items-center gap-6">
              <MagneticButton>
                <Link
                  href="/reservation"
                  className="inline-flex items-center justify-center bg-[#004741] px-8 py-3.5 text-xs uppercase tracking-[0.2em] font-medium text-[#F4EFEA] hover:bg-[#0E3D38] transition-colors shadow-md"
                >
                  Découvrir les Séjours
                </Link>
              </MagneticButton>

              <Link
                href="/galerie"
                className="text-xs uppercase tracking-[0.18em] font-semibold text-[#004741] hover:text-[#C46849] transition-colors underline underline-offset-8"
              >
                Explorer la galerie
              </Link>
            </div>
          </div>

          {/* Right Column: Foreground Architectural Image + Rotating Seal */}
          <div className="relative lg:col-span-6 flex justify-center z-10">
            <div
              ref={frontImageRef}
              className="relative w-full max-w-md lg:max-w-lg aspect-[4/5] rounded-3xl overflow-hidden shadow-2xl border-8 border-[#F4EFEA] will-change-transform"
            >
              <Image
                src="/images/la-maison-d-akoula.jpg"
                alt="Architecture emblématique de La Maison d'Akoula"
                fill
                sizes="(min-width: 1024px) 50vw, 100vw"
                className="object-cover transition-transform duration-1000 hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent pointer-events-none" />
              <div className="absolute bottom-6 left-6 right-6 text-white text-xs uppercase tracking-widest">
                <p className="font-serif text-base italic">Domaine Privé</p>
                <p className="opacity-80">Assinie-Mafia, Côte d&apos;Ivoire</p>
              </div>
            </div>

            {/* Floating Rotating Seal (Technique #5) */}
            <div className="absolute -bottom-8 -left-6 sm:-left-10 z-30">
              <RotatingSeal size={140} />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
