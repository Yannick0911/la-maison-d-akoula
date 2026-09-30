"use client";

import { useEffect, useRef, type ReactNode } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

interface RedactedRevealProps {
  children: ReactNode;
  className?: string;
}

export default function RedactedReveal({
  children,
  className = "",
}: RedactedRevealProps) {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (typeof window === "undefined" || !containerRef.current) return;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReducedMotion) return;

    gsap.registerPlugin(ScrollTrigger);

    const el = containerRef.current;
    const ctx = gsap.context(() => {
      const masks = el.querySelectorAll(".redacted-curtain");

      if (masks.length > 0) {
        gsap.fromTo(
          masks,
          { scaleX: 1 },
          {
            scaleX: 0,
            transformOrigin: "right center",
            stagger: 0.12,
            ease: "power2.inOut",
            scrollTrigger: {
              trigger: el,
              start: "top 78%",
              end: "bottom 60%",
              scrub: 0.8,
            },
          }
        );
      }
    }, el);

    return () => ctx.revert();
  }, []);

  return (
    <div ref={containerRef} className={`relative ${className}`}>
      {children}
    </div>
  );
}

export function RedactedWord({
  word,
  accent = "gold",
}: {
  word: string;
  accent?: "gold" | "terracotta" | "cyprus";
}) {
  const accentColors = {
    gold: "bg-[#EACB6E]",
    terracotta: "bg-[#C46849]",
    cyprus: "bg-[#004741]",
  };

  return (
    <span className="relative inline-block px-1 align-baseline overflow-hidden">
      <span className="relative z-10">{word}</span>
      {/* Retracting veil curtain */}
      <span
        className={`redacted-curtain absolute inset-0 ${accentColors[accent]} opacity-80 z-20 pointer-events-none will-change-transform`}
      />
    </span>
  );
}
