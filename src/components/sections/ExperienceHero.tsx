"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import type { Experience } from "@/lib/content/experiences";

export default function ExperienceHero({ experience }: { experience: Experience }) {
  const containerRef = useRef<HTMLElement>(null);
  const imageRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (typeof window === "undefined" || !containerRef.current || !imageRef.current)
      return;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReducedMotion) return;

    gsap.registerPlugin(ScrollTrigger);

    const ctx = gsap.context(() => {
      gsap.to(imageRef.current, {
        yPercent: 18,
        ease: "none",
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top top",
          end: "bottom top",
          scrub: true,
        },
      });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={containerRef}
      className="relative flex min-h-[70svh] items-end overflow-hidden pb-16 pt-24"
    >
      <div
        ref={imageRef}
        className="absolute inset-0 -top-[10%] -bottom-[10%] h-[120%] w-full will-change-transform"
      >
        <Image
          src={`/images/${experience.image}`}
          alt={experience.title}
          fill
          priority
          sizes="100vw"
          className="object-cover object-center"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-stone-950/80 via-stone-900/40 to-stone-950/20" />
      </div>

      <div className="relative z-10 mx-auto w-full max-w-5xl px-6 text-[#F4EFEA] lg:px-12">
        <span className="text-xs uppercase tracking-[0.28em] text-[#EACB6E] font-medium block mb-3">
          Expérience Signature
        </span>
        <h1 className="font-serif text-4xl sm:text-6xl text-[#F4EFEA] leading-tight mb-4">
          {experience.title}
        </h1>
        <p className="max-w-2xl text-base sm:text-lg text-[#F4EFEA]/85 font-light leading-relaxed">
          {experience.intro}
        </p>
      </div>
    </section>
  );
}
