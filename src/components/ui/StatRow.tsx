"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

export default function StatRow({
  items,
}: {
  items: { value: string; label: string }[];
}) {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (typeof window === "undefined" || !containerRef.current) return;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReducedMotion) return;

    gsap.registerPlugin(ScrollTrigger);

    const ctx = gsap.context(() => {
      const counters = containerRef.current?.querySelectorAll(".stat-counter");
      counters?.forEach((counter) => {
        const rawTarget = counter.getAttribute("data-target") || "0";
        // Extract numeric part
        const numericMatch = rawTarget.match(/(\d+)/);
        if (!numericMatch) return;

        const targetValue = parseInt(numericMatch[0], 10);
        const prefix = rawTarget.slice(0, numericMatch.index);
        const suffix = rawTarget.slice(
          (numericMatch.index || 0) + numericMatch[0].length
        );

        const obj = { val: 0 };
        gsap.to(obj, {
          val: targetValue,
          duration: 1.6,
          ease: "power2.out",
          scrollTrigger: {
            trigger: containerRef.current,
            start: "top 85%",
            toggleActions: "play none none none",
          },
          onUpdate: () => {
            counter.textContent = `${prefix}${Math.round(obj.val)}${suffix}`;
          },
        });
      });
    }, containerRef);

    return () => ctx.revert();
  }, [items]);

  return (
    <div
      ref={containerRef}
      className="grid grid-cols-2 gap-8 sm:grid-cols-4 py-8 border-y border-stone-200/60"
    >
      {items.map((item) => (
        <div key={item.label} className="text-center">
          <p
            data-target={item.value}
            className="stat-counter font-serif text-3xl md:text-5xl text-[#C46849]"
          >
            {item.value}
          </p>
          <p className="mt-2 text-xs uppercase tracking-widest text-stone-500 font-medium">
            {item.label}
          </p>
        </div>
      ))}
    </div>
  );
}
