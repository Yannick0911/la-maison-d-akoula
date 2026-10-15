"use client";

import { useEffect, useRef } from "react";
import Image, { getImageProps } from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { prefersReducedMotion } from "@/lib/motion";

// Texture du lettrage : version optimisée par next/image (1200 px), pas le JPEG source.
const maskTexture = getImageProps({
  src: "/images/hero-lagune.jpg",
  alt: "",
  width: 1200,
  height: 900,
}).props.src;

export default function TextMaskZoom() {
  const containerRef = useRef<HTMLDivElement>(null);
  const textRef = useRef<HTMLHeadingElement>(null);
  const bgImageRef = useRef<HTMLDivElement>(null);
  const overlayRef = useRef<HTMLDivElement>(null);
  const subtitleRef = useRef<HTMLParagraphElement>(null);

  useEffect(() => {
    if (typeof window === "undefined" || !containerRef.current) return;

    if (prefersReducedMotion()) return;

    gsap.registerPlugin(ScrollTrigger);

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top top",
          end: "+=160%",
          pin: true,
          scrub: 1,
          anticipatePin: 1,
        },
      });

      // 1. Text zooms in from 1 to 5, revealing the panoramic lagoon photo
      tl.to(
        textRef.current,
        {
          scale: 4.8,
          opacity: 0,
          ease: "power2.inOut",
        },
        0
      )
        .to(
          subtitleRef.current,
          {
            opacity: 0,
            y: -30,
            ease: "power1.in",
          },
          0
        )
        // 2. Full bleed background fades in to full clarity
        .fromTo(
          bgImageRef.current,
          { opacity: 0.15, scale: 1.15 },
          { opacity: 1, scale: 1, ease: "power2.out" },
          0.1
        )
        // 3. Subtle vignette overlay for text readability
        .fromTo(
          overlayRef.current,
          { opacity: 0 },
          { opacity: 0.6, ease: "power2.out" },
          0.3
        );
    }, containerRef);

    return () => ctx.revert();
  }, []);

  // Le <div> externe appartient à React : GSAP insère son .pin-spacer à l'intérieur,
  // sinon React échoue à retirer la section de <main> au démontage (removeChild).
  return (
    <div>
    <section
      ref={containerRef}
      className="relative h-screen w-full overflow-hidden bg-[#1E4348] text-[#F4EFEA] flex flex-col items-center justify-center"
      aria-label="Expérience immersive Assinie"
    >
      {/* Background panoramic image (revealed by zoom-through) */}
      <div
        ref={bgImageRef}
        className="absolute inset-0 pointer-events-none will-change-transform"
      >
        <Image
          src="/images/hero-lagune.jpg"
          alt="Vue aérienne de La Maison d'Akoula entre lagune et océan"
          fill
          sizes="100vw"
          className="object-cover"
        />
      </div>

      {/* Dark luxury gradient overlay */}
      <div
        ref={overlayRef}
        className="absolute inset-0 bg-gradient-to-b from-[#004741]/80 via-black/40 to-[#1B3B3F]/90 pointer-events-none"
      />

      {/* Content wrapper */}
      <div className="relative z-10 flex flex-col items-center text-center px-6 max-w-5xl select-none">
        <p className="text-xs uppercase tracking-[0.3em] font-medium text-[#EACB6E] mb-6">
          • Sanctuaire Naturel Protégé •
        </p>

        {/* Zoom-through display typography */}
        <h2
          ref={textRef}
          style={{
            backgroundImage: `url(${maskTexture})`,
            backgroundSize: "cover",
            backgroundPosition: "center",
          }}
          className="text-mask-clip font-display text-[15vw] sm:text-[14vw] lg:text-[13vw] font-black uppercase tracking-tighter leading-none will-change-transform text-white drop-shadow-sm"
        >
          ASSINIE
        </h2>

        <p
          ref={subtitleRef}
          className="mt-6 font-display italic text-lg sm:text-2xl text-[#F0EDE4]/90 max-w-xl will-change-transform"
        >
          L&apos;alliance sacrée de la lagune paisible et des embruns de l&apos;Atlantique
        </p>
      </div>

      {/* Subtle indicator bottom */}
      <div className="absolute bottom-8 z-10 flex flex-col items-center gap-2 text-[#F4EFEA]/60 text-[11px] uppercase tracking-widest pointer-events-none">
        <span>Faire défiler pour explorer</span>
        <div className="w-[1px] h-6 bg-[#EACB6E]/60 animate-pulse motion-reduce:animate-none" />
      </div>
    </section>
    </div>
  );
}
