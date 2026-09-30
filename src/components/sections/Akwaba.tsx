"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { akwaba } from "@/lib/content/properties";
import TextReveal from "@/components/ui/TextReveal";

export default function Akwaba() {
  const imageWrapRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (typeof window === "undefined" || !imageWrapRef.current) return;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReducedMotion) return;

    gsap.registerPlugin(ScrollTrigger);

    const ctx = gsap.context(() => {
      // Image reveal with clip-path inset (measured on thedrake.ca)
      gsap.fromTo(
        imageWrapRef.current,
        { clipPath: "inset(12% 8% 12% 8% round 4px)" },
        {
          clipPath: "inset(0% 0% 0% 0% round 0px)",
          duration: 1.4,
          ease: "power3.out",
          scrollTrigger: {
            trigger: imageWrapRef.current,
            start: "top 75%",
            end: "bottom 85%",
            scrub: 1,
          },
        }
      );

      // Subtle parallax zoom on the image inside
      const img = imageWrapRef.current?.querySelector("img");
      if (img) {
        gsap.fromTo(
          img,
          { scale: 1.15 },
          {
            scale: 1.0,
            ease: "none",
            scrollTrigger: {
              trigger: imageWrapRef.current,
              start: "top bottom",
              end: "bottom top",
              scrub: true,
            },
          }
        );
      }
    });

    return () => ctx.revert();
  }, []);

  return (
    <section className="mx-auto grid max-w-7xl gap-16 px-6 py-28 lg:grid-cols-2 lg:items-center lg:px-12">
      {/* Visual with clip-path mask reveal */}
      <div
        ref={imageWrapRef}
        className="relative aspect-[4/5] overflow-hidden bg-stone-100 will-change-transform shadow-xl"
      >
        <Image
          src="/images/gallery-lagune-2.jpg"
          alt="Cocotiers et ponton en bord de lagune à Assinie"
          fill
          sizes="(min-width: 1024px) 45vw, 100vw"
          className="object-cover will-change-transform"
        />
        <div className="absolute inset-0 bg-stone-900/10" />
      </div>

      {/* Editorial Content with scroll-linked word-by-word reveal */}
      <div className="lg:pl-6">
        <span className="text-xs uppercase tracking-[0.28em] text-[#C46849] font-medium block mb-4">
          {akwaba.title}
        </span>
        <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl text-stone-900 leading-tight mb-8">
          L&apos;hospitalité comme une{" "}
          <span className="italic text-[#004741]">œuvre vivante</span>.
        </h2>

        <div className="space-y-6 text-stone-700 font-light text-base md:text-lg">
          {akwaba.paragraphs.map((paragraph, i) => (
            <TextReveal key={i} text={paragraph} />
          ))}
        </div>

        <div className="mt-12 pt-8 border-t border-stone-200/80 flex items-center justify-between">
          <div>
            <p className="font-serif italic text-xl text-stone-900">
              {akwaba.signatureName}
            </p>
            <p className="text-xs uppercase tracking-widest text-stone-400 mt-1">
              {akwaba.signatureRole}
            </p>
          </div>
          <div className="text-right">
            <span className="font-serif italic text-sm text-[#C46849]">
              Assinie-Mafia, Côte d&apos;Ivoire
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
