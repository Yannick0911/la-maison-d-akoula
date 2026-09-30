"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

interface MarqueeScrubProps {
  items: string[];
  speed?: number;
  className?: string;
}

export default function MarqueeScrub({
  items,
  speed = 1,
  className = "",
}: MarqueeScrubProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (typeof window === "undefined" || !trackRef.current) return;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReducedMotion) return;

    gsap.registerPlugin(ScrollTrigger);

    const track = trackRef.current;
    let baseOffset = 0;
    let extraVelocity = 0;

    const ctx = gsap.context(() => {
      // Listen to scroll velocity
      ScrollTrigger.create({
        trigger: containerRef.current,
        start: "top bottom",
        end: "bottom top",
        onUpdate: (self) => {
          // Accelerate or reverse direction slightly based on scroll speed
          extraVelocity = self.getVelocity() / 300;
        },
      });

      const tick = () => {
        baseOffset -= (0.8 + Math.abs(extraVelocity) * 0.15) * speed;
        // Damping velocity
        extraVelocity *= 0.92;

        if (track) {
          // Seamless loop when shifted by half the track width
          const totalWidth = track.scrollWidth / 2;
          if (Math.abs(baseOffset) >= totalWidth) {
            baseOffset = 0;
          }
          track.style.transform = `translate3d(${baseOffset}px, 0, 0)`;
        }
      };

      gsap.ticker.add(tick);

      return () => {
        gsap.ticker.remove(tick);
      };
    }, containerRef);

    return () => ctx.revert();
  }, [speed]);

  const duplicated = [...items, ...items, ...items, ...items];

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className={`overflow-hidden select-none whitespace-nowrap py-6 border-y border-stone-200/60 bg-stone-100/40 ${className}`}
    >
      <div ref={trackRef} className="inline-flex items-center gap-12 will-change-transform">
        {duplicated.map((item, idx) => (
          <span
            key={idx}
            className="flex items-center gap-12 text-sm tracking-[0.25em] uppercase text-stone-500 font-medium"
          >
            <span>{item}</span>
            <span className="w-1.5 h-1.5 rounded-full bg-[#C46849]" />
          </span>
        ))}
      </div>
    </div>
  );
}
