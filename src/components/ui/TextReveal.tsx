"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

interface TextRevealProps {
  text: string;
  className?: string;
  as?: "p" | "h2" | "h3" | "blockquote";
}

export default function TextReveal({
  text,
  className = "",
  as: Component = "p",
}: TextRevealProps) {
  const containerRef = useRef<HTMLParagraphElement>(null);
  const words = text.split(" ");

  useEffect(() => {
    if (typeof window === "undefined" || !containerRef.current) return;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReducedMotion) return;

    gsap.registerPlugin(ScrollTrigger);

    const ctx = gsap.context(() => {
      const wordElements = containerRef.current?.querySelectorAll(".reveal-word");
      if (!wordElements || wordElements.length === 0) return;

      gsap.fromTo(
        wordElements,
        {
          opacity: 0.15,
          y: 12,
        },
        {
          opacity: 1,
          y: 0,
          stagger: 0.05,
          ease: "power2.out",
          scrollTrigger: {
            trigger: containerRef.current,
            start: "top 80%",
            end: "bottom 55%",
            scrub: 0.8,
          },
        }
      );
    }, containerRef);

    return () => ctx.revert();
  }, [text]);

  const wordContent = words.map((word, i) => (
    <span key={i} className="inline-block overflow-hidden mr-[0.28em] align-top">
      <span className="reveal-word inline-block will-change-transform">
        {word}
      </span>
    </span>
  ));

  if (Component === "h2") {
    return (
      <h2
        ref={containerRef as unknown as React.RefObject<HTMLHeadingElement>}
        className={`leading-relaxed ${className}`}
      >
        {wordContent}
      </h2>
    );
  }

  if (Component === "h3") {
    return (
      <h3
        ref={containerRef as unknown as React.RefObject<HTMLHeadingElement>}
        className={`leading-relaxed ${className}`}
      >
        {wordContent}
      </h3>
    );
  }

  if (Component === "blockquote") {
    return (
      <blockquote
        ref={containerRef as unknown as React.RefObject<HTMLQuoteElement>}
        className={`leading-relaxed ${className}`}
      >
        {wordContent}
      </blockquote>
    );
  }

  return (
    <p ref={containerRef} className={`leading-relaxed ${className}`}>
      {wordContent}
    </p>
  );
}
