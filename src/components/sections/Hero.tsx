"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { siteConfig } from "@/lib/content/site";
import LagoonCanvas from "@/components/ui/LagoonCanvas";
import MagneticButton from "@/components/ui/MagneticButton";
import RotatingSeal from "@/components/ui/RotatingSeal";

export default function Hero() {
  const containerRef = useRef<HTMLElement>(null);
  const bgImageRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (typeof window === "undefined" || !containerRef.current) return;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReducedMotion) return;

    gsap.registerPlugin(ScrollTrigger);

    const ctx = gsap.context(() => {
      // Entrance timeline
      const tl = gsap.timeline({ defaults: { ease: "power3.out" } });

      tl.fromTo(
        ".hero-eyebrow",
        { opacity: 0, y: 20 },
        { opacity: 1, y: 0, duration: 0.9, delay: 0.2 }
      )
        .fromTo(
          ".hero-title-word",
          { opacity: 0, y: 35, rotateX: -20 },
          { opacity: 1, y: 0, rotateX: 0, stagger: 0.06, duration: 1.1 },
          "-=0.8"
        )
        .fromTo(
          ".hero-cta",
          { opacity: 0, y: 20 },
          { opacity: 1, y: 0, stagger: 0.12, duration: 0.8 },
          "-=0.9"
        );

      // Scroll-linked depth parallax on background image
      if (bgImageRef.current) {
        gsap.to(bgImageRef.current, {
          yPercent: 20,
          ease: "none",
          scrollTrigger: {
            trigger: containerRef.current,
            start: "top top",
            end: "bottom top",
            scrub: true,
          },
        });
      }
    }, containerRef);

    return () => ctx.revert();
  }, []);

  const titleWords = siteConfig.slogan.split(" ");

  return (
    <section
      ref={containerRef}
      className="relative flex min-h-[94svh] items-end justify-center overflow-hidden pb-20 pt-32"
    >
      {/* Background Image with depth parallax */}
      <div
        ref={bgImageRef}
        className="absolute inset-0 -top-[12%] -bottom-[12%] h-[124%] w-full will-change-transform"
      >
        <Image
          src="/images/hero-lagune.jpg"
          alt="La Maison d'Akoula - Assinie Mafia entre lagune et océan"
          fill
          priority
          sizes="100vw"
          className="object-cover object-center"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-stone-950/85 via-stone-900/40 to-stone-950/30" />
      </div>

      {/* Subtle Three.js WebGL Lagoon Shader layer */}
      <LagoonCanvas />

      {/* Hero Content */}
      <div
        ref={contentRef}
        className="relative z-10 mx-auto w-full max-w-5xl px-6 text-center text-[#F4EFEA] lg:px-10"
      >
        <div className="hero-eyebrow mb-6 inline-flex items-center gap-3 border border-stone-200/20 bg-stone-950/40 backdrop-blur-md px-4 py-1.5 text-xs uppercase tracking-[0.3em] text-[#EACB6E]">
          <span className="w-1.5 h-1.5 rounded-full bg-[#C46849]" />
          <span>{siteConfig.positioning}</span>
        </div>

        <h1 className="font-serif text-4xl sm:text-6xl lg:text-7xl leading-[1.12] tracking-tight mb-8">
          {titleWords.map((word, idx) => (
            <span key={idx} className="inline-block overflow-hidden mr-[0.25em]">
              <span className="hero-title-word inline-block will-change-transform">
                {word}
              </span>
            </span>
          ))}
        </h1>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-5 mt-10">
          <MagneticButton className="hero-cta">
            <Link
              href="/reservation"
              className="inline-flex items-center justify-center px-9 py-4 bg-[#C46849] text-[#F4EFEA] hover:bg-[#d57858] transition-colors text-xs uppercase tracking-[0.22em] font-medium shadow-lg"
            >
              Réserver votre séjour
            </Link>
          </MagneticButton>
          <MagneticButton className="hero-cta">
            <Link
              href="/le-groupe"
              className="inline-flex items-center justify-center px-9 py-4 border border-[#F4EFEA]/30 bg-stone-900/30 backdrop-blur-md text-[#F4EFEA] hover:bg-stone-900/60 transition-colors text-xs uppercase tracking-[0.22em] font-medium"
            >
              Découvrir la Maison
            </Link>
          </MagneticButton>
        </div>
      </div>

      {/* Authenticity seal bottom right (Technique #5) */}
      <div className="absolute bottom-8 right-8 z-20 hidden md:block">
        <RotatingSeal size={120} />
      </div>
    </section>
  );
}
