"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { usePathname } from "next/navigation";
import gsap from "gsap";

export default function PageTransition({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const curtainRef = useRef<HTMLDivElement>(null);
  const firstRenderRef = useRef(true);

  useEffect(() => {
    // Skip animation on first server load
    if (firstRenderRef.current) {
      firstRenderRef.current = false;
      return;
    }

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReducedMotion || !curtainRef.current) return;

    const curtain = curtainRef.current;
    const ctx = gsap.context(() => {
      const tl = gsap.timeline();
      tl.set(curtain, { display: "block", scaleY: 0, transformOrigin: "bottom" })
        .to(curtain, {
          scaleY: 1,
          duration: 0.35,
          ease: "power2.inOut",
        })
        .to(curtain, {
          scaleY: 0,
          transformOrigin: "top",
          duration: 0.45,
          ease: "power3.out",
          delay: 0.05,
          onComplete: () => {
            gsap.set(curtain, { display: "none" });
          },
        });
    });

    return () => ctx.revert();
  }, [pathname]);

  return (
    <>
      <div
        ref={curtainRef}
        aria-hidden="true"
        className="fixed inset-0 z-50 pointer-events-none hidden bg-[#C46849]"
        style={{
          backgroundImage:
            "linear-gradient(135deg, rgba(196, 104, 73, 0.98), rgba(44, 93, 99, 0.95))",
        }}
      >
        <div className="absolute inset-0 flex items-center justify-center">
          <span className="font-serif italic text-2xl tracking-widest text-[#F4EFEA] opacity-90">
            LA MAISON D&apos;AKOULA
          </span>
        </div>
      </div>
      {children}
    </>
  );
}
