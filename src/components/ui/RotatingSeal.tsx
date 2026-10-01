"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

interface RotatingSealProps {
  className?: string;
  size?: number;
}

export default function RotatingSeal({
  className = "",
  size = 130,
}: RotatingSealProps) {
  const sealRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (typeof window === "undefined" || !sealRef.current) return;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReducedMotion) return;

    gsap.registerPlugin(ScrollTrigger);

    const el = sealRef.current;
    const ctx = gsap.context(() => {
      // Continuous scrub rotation tied to scroll position
      gsap.to(el, {
        rotation: 360 * 2,
        ease: "none",
        scrollTrigger: {
          trigger: document.body,
          start: "top top",
          end: "bottom bottom",
          scrub: 1.5,
        },
      });
    }, el);

    return () => ctx.revert();
  }, []);

  return (
    <div
      ref={sealRef}
      style={{ width: size, height: size }}
      className={`relative select-none pointer-events-none ${className}`}
      aria-hidden="true"
    >
      <svg
        viewBox="0 0 200 200"
        className="w-full h-full animate-spin-slow"
      >
        <defs>
          <path
            id="seal-circle-path"
            d="M 100, 100 m -75, 0 a 75,75 0 1,1 150,0 a 75,75 0 1,1 -150,0"
          />
        </defs>

        {/* Circular text */}
        <text className="text-[10.5px] uppercase font-sans font-semibold tracking-[0.22em] fill-[#C46849]">
          <textPath href="#seal-circle-path" startOffset="0%">
            LA MAISON D&apos;AKOULA • PALACE 5★ • ASSINIE-MAFIA •
          </textPath>
        </text>

        {/* Central luxury emblem */}
        <circle cx="100" cy="100" r="42" fill="#F4EFEA" stroke="#C46849" strokeWidth="1" strokeDasharray="2 3" opacity="0.8" />
        <circle cx="100" cy="100" r="34" fill="#1E4348" />
        
        {/* Star / Solar flower symbol */}
        <path
          d="M100 86 L103 96 L113 97 L105 103 L108 113 L100 107 L92 113 L95 103 L87 97 L97 96 Z"
          fill="#E8A38A"
        />
      </svg>
    </div>
  );
}
