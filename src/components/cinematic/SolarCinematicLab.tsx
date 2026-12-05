"use client";

import React, { useEffect, useRef, useState, useCallback } from "react";
import Link from "next/link";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowUpRight } from "lucide-react";
import { prefersReducedMotion } from "@/lib/motion";

/* ═══════════════════════════════════════════════════════════════════
   ATELIER CINÉMATIQUE V6 — LA MAISON D'AKOULA (SOLAR LUXURY EDITION)
   Direction Artistique Haute Couture & Storytelling Continu :
   1. PALETTE SOLAIRE RAYONNANTE : Sable doré minéral, ivoire solaire, 
      terracotta vibrant, laiton brossé et vert palme profond.
   2. HERO 3D PLONGEANT & PROFOND : Plongée verticale vertigineuse vers
      la surface de la lagune avec perspective 3D sur le scroll.
   3. TRANSITIONS BRUTALES & CHOQUANTES : Lames guillotine géométriques,
      claquements d'obturateur et ruptures angulaires entre les rubriques.
   4. LES DEMEURES AVEC TYPOGRAPHIE FLOTTANTE LISIBLE : Chaque lettrage
      flotte de manière indépendante, aérée, sans chevauchement ni confusion.
   5. FINALE RALENTIE & ÉTIRÉE : Épilogue majestueux à cadence contemplative.
   6. MOUVEMENT GLOBAL : Ombres de palmes ondulantes, brise lagunaire,
      dérive 2.5D continue et moteur 3D Lerp 120 FPS direct GPU.
   7. TYPOGRAPHIES ORIGINALES & ICONOGRAPHIE BOTANIQUE : Police Italiana,
      Syne et icônes d'orfèvrerie de palmiers d'Assinie.
   ═══════════════════════════════════════════════════════════════════ */

const PALETTE = {
  solarSand: "#F8F4EE",
  solarSandDeep: "#EFE8DC",
  solarIvory: "#FAF7F2",
  solarDune: "#E8DCB8",
  solarGold: "#D4A348",
  solarGoldBright: "#ECC36F",
  terracotta: "#C4623C",
  terracottaDark: "#9E4524",
  palmGreen: "#1E3F38",
  palmGreenDark: "#132824",
  espresso: "#1C1714",
  espressoMuted: "#5F554E",
  espressoFaint: "#968A80",
  brass: "#C29B48",
};

const CHAPTERS = [
  { id: "I", label: "Le Seuil" },
  { id: "II", label: "Terre Sauvage" },
  { id: "III", label: "Les Demeures" },
  { id: "IV", label: "Diptyque" },
  { id: "V", label: "La Matière" },
  { id: "VI", label: "L'Épilogue" },
];


/* ─── ICÔNES D'ORFÈVRERIE BOTANIQUE : PALMIERS D'ASSINIE ─── */
const PalmTreeIcon = ({
  className = "w-6 h-6",
  strokeWidth = 1.2,
}: {
  className?: string;
  strokeWidth?: number;
}) => (
  <svg
    viewBox="0 0 48 48"
    fill="none"
    className={className}
    stroke="currentColor"
    strokeWidth={strokeWidth}
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    {/* Tronc élancé incurvé */}
    <path d="M23.5 44 C23.5 35, 22.5 27, 24 19" />
    <path d="M24.5 44 C24.5 35, 23.8 27, 24 19" />
    {/* Anneaux du stipe */}
    <line x1="22.5" y1="38" x2="25.5" y2="38" />
    <line x1="22.8" y1="32" x2="25.2" y2="32" />
    <line x1="23.2" y1="26" x2="24.8" y2="26" />
    {/* Palme 1 - Envol Gauche Haut */}
    <path
      d="M24 19 C21 13, 14 10, 7 12 C11 17, 17 19, 24 19"
      fill="currentColor"
      fillOpacity="0.12"
    />
    {/* Palme 2 - Couronne Cœur Gauche */}
    <path
      d="M24 19 C23 10, 18 5, 13 4 C16 10, 20 15, 24 19"
      fill="currentColor"
      fillOpacity="0.12"
    />
    {/* Palme 3 - Pointe Zénith */}
    <path d="M24 19 C24 9, 24 3, 24 1.5 C24.8 7, 24.8 14, 24 19" />
    {/* Palme 4 - Couronne Cœur Droite */}
    <path
      d="M24 19 C25 10, 30 5, 35 4 C32 10, 28 15, 24 19"
      fill="currentColor"
      fillOpacity="0.12"
    />
    {/* Palme 5 - Envol Droit Haut */}
    <path
      d="M24 19 C27 13, 34 10, 41 12 C37 17, 31 19, 24 19"
      fill="currentColor"
      fillOpacity="0.12"
    />
    {/* Palme 6 - Arc Bas Gauche tombant */}
    <path
      d="M24 19 C18 18, 11 20, 5 24 C11 25, 18 23, 24 19"
      fill="currentColor"
      fillOpacity="0.08"
    />
    {/* Palme 7 - Arc Bas Droit tombant */}
    <path
      d="M24 19 C30 18, 37 20, 43 24 C37 25, 30 23, 24 19"
      fill="currentColor"
      fillOpacity="0.08"
    />
    {/* Dune de sable au pied */}
    <path d="M15 44 C19 43, 29 43, 33 44" strokeWidth="1" />
  </svg>
);

const PalmBranchIcon = ({ className = "w-12 h-4" }: { className?: string }) => (
  <svg
    viewBox="0 0 64 20"
    fill="none"
    className={className}
    stroke="currentColor"
    strokeWidth="1"
    strokeLinecap="round"
  >
    <path d="M2 10 Q 32 6 62 10" />
    <path d="M12 9 C 14 5 18 5 20 8" />
    <path d="M14 11 C 16 15 20 15 22 12" />
    <path d="M24 8 C 27 3 31 3 34 8" />
    <path d="M26 12 C 29 17 33 17 36 12" />
    <path d="M38 8 C 42 4 46 4 49 9" />
    <path d="M40 12 C 44 16 48 16 51 11" />
  </svg>
);

const PalmSeal = ({
  size = 64,
  className = "text-terracotta-deep",
}: {
  size?: number;
  className?: string;
}) => (
  <div
    className={`relative inline-flex items-center justify-center ${className}`}
    style={{ width: size, height: size }}
  >
    <svg
      viewBox="0 0 64 64"
      fill="none"
      className="w-full h-full animate-[spin_40s_linear_infinite]"
      stroke="currentColor"
      strokeWidth="0.8"
    >
      <circle cx="32" cy="32" r="30" strokeDasharray="3 3" />
      <circle cx="32" cy="32" r="26" />
      {[0, 30, 60, 90, 120, 150, 180, 210, 240, 270, 300, 330].map((deg) => (
        <line
          key={deg}
          x1="32"
          y1="2"
          x2="32"
          y2="5"
          transform={`rotate(${deg} 32 32)`}
          strokeWidth="1"
        />
      ))}
    </svg>
    <div className="absolute inset-0 flex items-center justify-center">
      <PalmTreeIcon className="w-6 h-6 text-current" strokeWidth={1.2} />
    </div>
  </div>
);

const DoublePalmIcon = ({ className = "w-8 h-8" }: { className?: string }) => (
  <div className={`relative inline-flex items-center justify-center ${className}`}>
    <PalmTreeIcon className="w-6 h-6 -rotate-6 text-current" />
    <PalmTreeIcon className="w-5 h-5 rotate-12 translate-x-1.5 translate-y-1 opacity-70 text-current" />
  </div>
);

export default function SolarCinematicLab() {
  const containerRef = useRef<HTMLDivElement>(null);
  const progressBarRef = useRef<HTMLDivElement>(null);
  const activeChapterRef = useRef<number>(0);
  const [activeChapter, setActiveChapter] = useState(0);
  const [soundActive, setSoundActive] = useState(false);
  const audioCtxRef = useRef<AudioContext | null>(null);
  const gainNodeRef = useRef<GainNode | null>(null);

  // Preloader
  const [loading, setLoading] = useState(true);
  const [progress, setProgress] = useState(0);

  // Refs de chorégraphie
  const portalRef = useRef<HTMLDivElement>(null);
  const portalEmblemRef = useRef<HTMLDivElement>(null);
  const portalLettersRef = useRef<HTMLDivElement>(null);
  const portalBgRef = useRef<HTMLDivElement>(null);
  const portalWaterDiveRef = useRef<HTMLDivElement>(null);

  // Transitions Brutales Refs
  const brutalSlice1Ref = useRef<HTMLDivElement>(null);
  const brutalSlice2Ref = useRef<HTMLDivElement>(null);
  const brutalSlice3Ref = useRef<HTMLDivElement>(null);
  const brutalSlice4Ref = useRef<HTMLDivElement>(null);

  const atmosphereRef = useRef<HTMLDivElement>(null);
  const galleryPinRef = useRef<HTMLDivElement>(null);
  const galleryTrackRef = useRef<HTMLDivElement>(null);

  const splitRef = useRef<HTMLDivElement>(null);
  const splitLeftRef = useRef<HTMLDivElement>(null);
  const splitRightRef = useRef<HTMLDivElement>(null);

  const zoomContainerRef = useRef<HTMLDivElement>(null);
  const zoomLayer1Ref = useRef<HTMLDivElement>(null);
  const zoomLayer2Ref = useRef<HTMLDivElement>(null);
  const zoomLayer3Ref = useRef<HTMLDivElement>(null);
  const zoomTelemetryRef = useRef<HTMLDivElement>(null);
  const zoomTitle1Ref = useRef<HTMLHeadingElement>(null);
  const zoomTitle2Ref = useRef<HTMLHeadingElement>(null);
  const zoomTitle3Ref = useRef<HTMLHeadingElement>(null);

  const irisContentRef = useRef<HTMLDivElement>(null);

  const finaleRef = useRef<HTMLDivElement>(null);
  const finaleTitleRef = useRef<HTMLHeadingElement>(null);
  const finaleTextRef = useRef<HTMLParagraphElement>(null);
  const finaleCtaRef = useRef<HTMLDivElement>(null);

  // Helper pour mise à jour chapitres sans re-renders superflus
  const updateActiveChapter = useCallback((newChap: number) => {
    if (activeChapterRef.current !== newChap) {
      activeChapterRef.current = newChap;
      setActiveChapter(newChap);
    }
  }, []);

  // Preloader solaire
  useEffect(() => {
    // Mouvement réduit : le préchargeur se termine au premier tick, sans compteur animé.
    const reduced = prefersReducedMotion();
    let p = 0;
    const interval = setInterval(() => {
      p += reduced ? 100 : Math.floor(Math.random() * 14) + 8;
      if (p >= 100) {
        p = 100;
        clearInterval(interval);
        setProgress(100);
        setTimeout(() => setLoading(false), reduced ? 0 : 450);
      } else {
        setProgress(p);
      }
    }, 28);
    return () => clearInterval(interval);
  }, []);

  // Navigation par Chapitres (les refs sont stables : aucune dépendance)
  const scrollToChapter = useCallback((idx: number) => {
    const sectionRefs = [portalRef, atmosphereRef, galleryPinRef, splitRef, zoomContainerRef, finaleRef];
    const target = sectionRefs[idx]?.current;
    if (target) {
      target.scrollIntoView({ behavior: "smooth" });
    }
  }, []);

  // Murmure marin et alizés solaires (Web Audio API)
  const toggleSound = useCallback(() => {
    if (typeof window === "undefined") return;

    if (!soundActive) {
      try {
        const AudioCtxClass =
          window.AudioContext ||
          (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;

        if (!audioCtxRef.current) {
          const ctx = new AudioCtxClass();
          audioCtxRef.current = ctx;

          const bufferSize = ctx.sampleRate * 2;
          const noiseBuffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
          const output = noiseBuffer.getChannelData(0);
          let b0 = 0, b1 = 0, b2 = 0, b3 = 0, b4 = 0, b5 = 0, b6 = 0;
          for (let i = 0; i < bufferSize; i++) {
            const white = Math.random() * 2 - 1;
            b0 = 0.99886 * b0 + white * 0.0555179;
            b1 = 0.99332 * b1 + white * 0.0750759;
            b2 = 0.969 * b2 + white * 0.153852;
            b3 = 0.8665 * b3 + white * 0.3104856;
            b4 = 0.55 * b4 + white * 0.5329522;
            b5 = -0.7616 * b5 - white * 0.016898;
            output[i] = (b0 + b1 + b2 + b3 + b4 + b5 + b6 + white * 0.5362) * 0.035;
            b6 = white * 0.115926;
          }

          const noiseSource = ctx.createBufferSource();
          noiseSource.buffer = noiseBuffer;
          noiseSource.loop = true;

          // Filtre doux évoquant la brise dans les palmiers et l'onde tiède
          const filter = ctx.createBiquadFilter();
          filter.type = "lowpass";
          filter.frequency.setValueAtTime(320, ctx.currentTime);

          const lfo = ctx.createOscillator();
          lfo.frequency.setValueAtTime(0.12, ctx.currentTime);
          const lfoGain = ctx.createGain();
          lfoGain.gain.setValueAtTime(140, ctx.currentTime);
          lfo.connect(lfoGain);
          lfoGain.connect(filter.frequency);
          lfo.start();

          const gain = ctx.createGain();
          gain.gain.setValueAtTime(0.001, ctx.currentTime);
          gain.gain.exponentialRampToValueAtTime(0.14, ctx.currentTime + 2.5);

          noiseSource.connect(filter);
          filter.connect(gain);
          gain.connect(ctx.destination);
          noiseSource.start();

          gainNodeRef.current = gain;
        } else {
          if (audioCtxRef.current.state === "suspended") {
            audioCtxRef.current.resume();
          }
          if (gainNodeRef.current) {
            gainNodeRef.current.gain.cancelScheduledValues(audioCtxRef.current.currentTime);
            gainNodeRef.current.gain.setValueAtTime(0.001, audioCtxRef.current.currentTime);
            gainNodeRef.current.gain.exponentialRampToValueAtTime(0.14, audioCtxRef.current.currentTime + 2);
          }
        }
        setSoundActive(true);
      } catch {
        setSoundActive(false);
      }
    } else {
      if (audioCtxRef.current && gainNodeRef.current) {
        gainNodeRef.current.gain.cancelScheduledValues(audioCtxRef.current.currentTime);
        gainNodeRef.current.gain.exponentialRampToValueAtTime(0.0001, audioCtxRef.current.currentTime + 1.2);
        setTimeout(() => setSoundActive(false), 1200);
      } else {
        setSoundActive(false);
      }
    }
  }, [soundActive]);

  // ─── MASTER GSAP ORCHESTRATION ─────────────────────────
  useEffect(() => {
    if (loading) return;
    if (typeof window === "undefined") return;

    if (prefersReducedMotion()) return;

    gsap.registerPlugin(ScrollTrigger);

    const ctx = gsap.context(() => {
      // ══════════════════════════════════════════════════════
      // FIL DE PROGRESSION SOLAIRE (GPU DIRECT LERP)
      // ══════════════════════════════════════════════════════
      ScrollTrigger.create({
        trigger: containerRef.current,
        start: "top top",
        end: "bottom bottom",
        onUpdate: (self) => {
          if (progressBarRef.current) {
            progressBarRef.current.style.transform = `scaleX(${self.progress})`;
          }
        },
      });

      // ══════════════════════════════════════════════════════
      // 1. ACTE I — HERO BESPOKE "AKOULA" AVEC FOND PLONGEANT 3D
      //    Plongée profonde vers la lagune avec perspective accentuée
      // ══════════════════════════════════════════════════════
      if (portalRef.current && portalLettersRef.current && portalBgRef.current) {
        const letters = portalLettersRef.current.querySelectorAll(".portal-char");
        const centerO = portalLettersRef.current.querySelector(".char-center-o");

        const portalTl = gsap.timeline({
          scrollTrigger: {
            trigger: portalRef.current,
            start: "top top",
            end: "+=1100",
            scrub: 0.9,
            pin: true,
            anticipatePin: 1,
            onUpdate: (self) => {
              if (self.progress < 0.25) updateActiveChapter(0);
            },
          },
        });

        if (portalEmblemRef.current) {
          portalTl.to(
            portalEmblemRef.current,
            {
              opacity: 0,
              y: -70,
              scale: 0.8,
              duration: 0.25,
              ease: "power2.inOut",
            },
            0
          );
        }

        // Dispersion 3D asymétrique des lettres
        letters.forEach((el, index) => {
          if (el === centerO) return;
          const isLeft = index < 2;
          portalTl.to(
            el,
            {
              xPercent: isLeft ? -160 : 160,
              yPercent: index % 2 === 0 ? -70 : 70,
              rotation: isLeft ? -20 : 20,
              scale: 6,
              opacity: 0,
              duration: 0.65,
              ease: "power2.in",
            },
            0.04
          );
        });

        // La lettre "O" devient le hublot immersif
        if (centerO) {
          portalTl.to(
            centerO,
            {
              scale: 44,
              opacity: 0,
              duration: 0.92,
              ease: "power3.in",
            },
            0.06
          );
        }

        // BACKGROUND HERO PLONGEANT ET PROFOND (Vertige 3D vers l'eau)
        portalTl.fromTo(
          portalBgRef.current,
          {
            opacity: 0,
            scale: 1.85,
            yPercent: -22,
            rotateX: 28,
          },
          {
            opacity: 1,
            scale: 1.04,
            yPercent: 18,
            rotateX: 4,
            duration: 0.85,
            ease: "power2.out",
          },
          0.32
        );

        // Calque miroir d'eau plongeant au premier plan
        if (portalWaterDiveRef.current) {
          portalTl.fromTo(
            portalWaterDiveRef.current,
            {
              opacity: 0,
              scale: 2.2,
              yPercent: 40,
            },
            {
              opacity: 0.75,
              scale: 1.1,
              yPercent: -10,
              duration: 0.8,
              ease: "power1.out",
            },
            0.4
          );
        }
      }

      // ══════════════════════════════════════════════════════
      // TRANSITION BRUTALE 01 : LA FAILLE GÉOMÉTRIQUE SOLAIRE
      // (Remplacement du bloc hospitalité par une lame guillotine choquante)
      // ══════════════════════════════════════════════════════
      if (brutalSlice1Ref.current) {
        const leftBlade = brutalSlice1Ref.current.querySelector(".blade-left");
        const rightBlade = brutalSlice1Ref.current.querySelector(".blade-right");
        const centerStamp = brutalSlice1Ref.current.querySelector(".blade-stamp");

        const bladeTl = gsap.timeline({
          scrollTrigger: {
            trigger: brutalSlice1Ref.current,
            start: "top bottom",
            end: "bottom top",
            scrub: 0.6,
          },
        });

        if (leftBlade && rightBlade) {
          bladeTl
            .fromTo(
              leftBlade,
              { xPercent: -100, skewX: 12 },
              { xPercent: 0, skewX: 0, ease: "power3.out" },
              0
            )
            .fromTo(
              rightBlade,
              { xPercent: 100, skewX: -12 },
              { xPercent: 0, skewX: 0, ease: "power3.out" },
              0
            );
        }

        if (centerStamp) {
          bladeTl.fromTo(
            centerStamp,
            { scale: 2.5, opacity: 0, letterSpacing: "1em" },
            { scale: 1, opacity: 1, letterSpacing: "0.35em", ease: "expo.out" },
            0.15
          );
        }
      }

      // ══════════════════════════════════════════════════════
      // 2. ACTE II — LES ATMOSPHÈRES EN DÉRIVE ASYMÉTRIQUE SOLAIRE
      // ══════════════════════════════════════════════════════
      if (atmosphereRef.current) {
        ScrollTrigger.create({
          trigger: atmosphereRef.current,
          start: "top center",
          end: "bottom center",
          onEnter: () => updateActiveChapter(1),
          onEnterBack: () => updateActiveChapter(1),
        });

        const floatPlates = atmosphereRef.current.querySelectorAll("[data-parallax-y]");
        floatPlates.forEach((plate) => {
          const el = plate as HTMLElement;
          const speed = parseFloat(el.dataset.parallaxY || "0");
          const rotate = parseFloat(el.dataset.parallaxRotate || "0");
          gsap.to(el, {
            yPercent: speed * 32,
            rotation: rotate,
            ease: "none",
            scrollTrigger: {
              trigger: atmosphereRef.current,
              start: "top bottom",
              end: "bottom top",
              scrub: 1.2,
            },
          });
        });

        // Dérive 2.5D des lettrages d'Assinie
        const bgAtmosphereWords = atmosphereRef.current.querySelectorAll(".bg-atmosphere-typo");
        bgAtmosphereWords.forEach((word, idx) => {
          gsap.to(word, {
            yPercent: idx % 2 === 0 ? -24 : 20,
            ease: "none",
            scrollTrigger: {
              trigger: atmosphereRef.current,
              start: "top bottom",
              end: "bottom top",
              scrub: 1.4,
            },
          });
        });
      }

      // ══════════════════════════════════════════════════════
      // TRANSITION BRUTALE 02 : LE CHOC DES TROIS PLAQUES ARCHITECTURALES
      // (Bandes horizontales qui s'écrasent violemment avant la galerie)
      // ══════════════════════════════════════════════════════
      if (brutalSlice2Ref.current) {
        const slab1 = brutalSlice2Ref.current.querySelector(".slam-slab-1");
        const slab2 = brutalSlice2Ref.current.querySelector(".slam-slab-2");
        const slab3 = brutalSlice2Ref.current.querySelector(".slam-slab-3");

        gsap
          .timeline({
            scrollTrigger: {
              trigger: brutalSlice2Ref.current,
              start: "top 80%",
              end: "bottom 20%",
              scrub: 0.5,
            },
          })
          .fromTo(slab1, { xPercent: -120 }, { xPercent: 0, ease: "power4.out" }, 0)
          .fromTo(slab2, { xPercent: 120 }, { xPercent: 0, ease: "power4.out" }, 0.08)
          .fromTo(slab3, { xPercent: -120 }, { xPercent: 0, ease: "power4.out" }, 0.16);
      }

      // ══════════════════════════════════════════════════════
      // 3. ACTE III — LES DEMEURES : TYPOGRAPHIES FLOTTANTES LISIBLES
      //    Scroll optimisé, lettrages aérés sans collision, dérives 3D
      // ══════════════════════════════════════════════════════
      if (galleryPinRef.current && galleryTrackRef.current) {
        const isMobile = typeof window !== "undefined" && window.innerWidth < 768;
        const totalScroll =
          galleryTrackRef.current.scrollWidth - window.innerWidth;
        const scrollDist = Math.round(totalScroll * 0.55);

        ScrollTrigger.create({
          trigger: galleryPinRef.current,
          start: "top center",
          end: `+=${scrollDist}`,
          onEnter: () => updateActiveChapter(2),
          onEnterBack: () => updateActiveChapter(2),
        });

        // Défilement horizontal principal
        gsap.to(galleryTrackRef.current, {
          x: -totalScroll,
          ease: "none",
          scrollTrigger: {
            trigger: galleryPinRef.current,
            start: "top top",
            end: () => `+=${scrollDist}`,
            scrub: 0.85,
            pin: true,
            anticipatePin: 1,
            invalidateOnRefresh: true,
          },
        });

        // Dérive verticale des images de demeures (atténuée sur mobile pour éviter tout rognage)
        const driftImages = galleryTrackRef.current.querySelectorAll(".gallery-drift-img");
        driftImages.forEach((item, idx) => {
          const el = item as HTMLElement;
          const yDir = idx % 2 === 0 ? -1 : 1;
          gsap.to(el, {
            yPercent: isMobile ? yDir * 5 : yDir * 28,
            ease: "none",
            scrollTrigger: {
              trigger: galleryPinRef.current,
              start: "top top",
              end: () => `+=${scrollDist}`,
              scrub: 1.1,
            },
          });
        });

        // Dérive des descriptions en contre-rythme (atténuée sur mobile)
        const driftTexts = galleryTrackRef.current.querySelectorAll(".gallery-drift-text");
        driftTexts.forEach((item, idx) => {
          const el = item as HTMLElement;
          const yDir = idx % 2 === 0 ? 1 : -1;
          gsap.to(el, {
            yPercent: isMobile ? yDir * 4 : yDir * 24,
            ease: "none",
            scrollTrigger: {
              trigger: galleryPinRef.current,
              start: "top top",
              end: () => `+=${scrollDist}`,
              scrub: 1.3,
            },
          });
        });

        // Typographie flottante lisible : flottement doux sans jamais s'écraser
        const floatingTypos = galleryTrackRef.current.querySelectorAll(".floating-demeure-typo");
        floatingTypos.forEach((typo, idx) => {
          gsap.to(typo, {
            yPercent: isMobile ? (idx % 2 === 0 ? -4 : 4) : (idx % 2 === 0 ? -18 : 18),
            xPercent: isMobile ? 0 : -12,
            ease: "none",
            scrollTrigger: {
              trigger: galleryPinRef.current,
              start: "top top",
              end: () => `+=${scrollDist}`,
              scrub: 1.4,
            },
          });
        });
      }

      // ══════════════════════════════════════════════════════
      // TRANSITION BRUTALE 03 : L'INVERSION ANGULAIRE DU PLAN
      // (Coupure oblique à haute vitesse entre Demeures et Diptyque)
      // ══════════════════════════════════════════════════════
      if (brutalSlice3Ref.current) {
        const diagonalBanner = brutalSlice3Ref.current.querySelector(".diagonal-slash-bar");
        gsap.fromTo(
          diagonalBanner,
          { scaleX: 0, rotate: -4 },
          {
            scaleX: 1,
            rotate: 0,
            ease: "power3.out",
            scrollTrigger: {
              trigger: brutalSlice3Ref.current,
              start: "top 75%",
              end: "bottom 30%",
              scrub: 0.6,
            },
          }
        );
      }

      // ══════════════════════════════════════════════════════
      // 4. ACTE IV — LE DIPTYQUE ASYMÉTRIQUE CONTRA-SCROLL
      // ══════════════════════════════════════════════════════
      if (splitRef.current && splitLeftRef.current && splitRightRef.current) {
        ScrollTrigger.create({
          trigger: splitRef.current,
          start: "top center",
          end: "bottom center",
          onEnter: () => updateActiveChapter(3),
          onEnterBack: () => updateActiveChapter(3),
        });

        gsap.to(splitLeftRef.current, {
          yPercent: -18,
          ease: "none",
          scrollTrigger: {
            trigger: splitRef.current,
            start: "top bottom",
            end: "bottom top",
            scrub: 1.0,
          },
        });

        gsap.to(splitRightRef.current, {
          yPercent: 18,
          ease: "none",
          scrollTrigger: {
            trigger: splitRef.current,
            start: "top bottom",
            end: "bottom top",
            scrub: 1.0,
          },
        });
      }

      // ══════════════════════════════════════════════════════
      // TRANSITION BRUTALE 04 : L'OBTURATEUR OPTIQUE CHOC
      // (4 équerres de visée qui se ferment avant le zoom matière)
      // ══════════════════════════════════════════════════════
      if (brutalSlice4Ref.current) {
        const brackets = brutalSlice4Ref.current.querySelectorAll(".shutter-bracket");
        gsap.fromTo(
          brackets,
          { scale: 2.2, opacity: 0 },
          {
            scale: 1,
            opacity: 1,
            stagger: 0.05,
            ease: "power2.out",
            scrollTrigger: {
              trigger: brutalSlice4Ref.current,
              start: "top 80%",
              end: "bottom 35%",
              scrub: 0.6,
            },
          }
        );
      }

      // ══════════════════════════════════════════════════════
      // 5. ACTE V — ZOOM KINÉTIQUE DANS LA MATIÈRE (RALENTI À +=3000)
      // ══════════════════════════════════════════════════════
      if (
        zoomContainerRef.current &&
        zoomLayer1Ref.current &&
        zoomLayer2Ref.current &&
        zoomLayer3Ref.current
      ) {
        ScrollTrigger.create({
          trigger: zoomContainerRef.current,
          start: "top center",
          end: "+=3000",
          onEnter: () => updateActiveChapter(4),
          onEnterBack: () => updateActiveChapter(4),
        });

        const zoomTl = gsap.timeline({
          scrollTrigger: {
            trigger: zoomContainerRef.current,
            start: "top top",
            end: "+=3000",
            scrub: 1.4,
            pin: true,
            anticipatePin: 1,
            onUpdate: (self) => {
              if (zoomTelemetryRef.current) {
                const p = self.progress;
                let altitude = "500 M";
                let focal = "24 MM GRAND ANGLE";
                let scaleDesc = "ÉCHELLE 1:10000";

                if (p > 0.28 && p <= 0.62) {
                  const altNum = Math.round(500 - (p - 0.28) * (485 / 0.34));
                  altitude = `${altNum} M`;
                  focal = "50 MM STANDARD";
                  scaleDesc = "ÉCHELLE 1:500";
                } else if (p > 0.62) {
                  const cmNum = Math.max(10, Math.round(1500 - (p - 0.62) * (1490 / 0.38)));
                  altitude = cmNum >= 100 ? `${(cmNum / 100).toFixed(1)} M` : `${cmNum} CM`;
                  focal = "105 MM MACRO";
                  scaleDesc = "ÉCHELLE 1:1";
                }
                const label = zoomTelemetryRef.current.querySelector(".telemetry-data");
                if (label) label.textContent = `${altitude}  ·  ${focal}  ·  ${scaleDesc}`;
              }
            },
          },
        });

        // Palier 1 : Drone 500m
        zoomTl
          .to(
            zoomLayer1Ref.current,
            {
              scale: 2.8,
              opacity: 0,
              duration: 1.6,
              ease: "power2.inOut",
            },
            "+=0.4"
          )
          .to(
            zoomTitle1Ref.current,
            {
              letterSpacing: "0.6em",
              opacity: 0,
              duration: 1.1,
              ease: "power2.in",
            },
            0.4
          )
          // Palier 2 : Façade 15m
          .fromTo(
            zoomLayer2Ref.current,
            { scale: 0.82, opacity: 0 },
            { scale: 1, opacity: 1, duration: 1.2, ease: "power2.out" },
            "-=0.6"
          )
          .fromTo(
            zoomTitle2Ref.current,
            { opacity: 0, yPercent: 35 },
            { opacity: 1, yPercent: 0, duration: 1.0, ease: "power2.out" },
            "-=0.8"
          )
          .to(
            zoomLayer2Ref.current,
            {
              scale: 2.5,
              opacity: 0,
              duration: 1.6,
              ease: "power2.inOut",
            },
            "+=0.5"
          )
          .to(
            zoomTitle2Ref.current,
            {
              scale: 1.4,
              opacity: 0,
              duration: 1.0,
            },
            "-=0.9"
          )
          // Palier 3 : Macro Matière 10cm
          .fromTo(
            zoomLayer3Ref.current,
            { scale: 0.84, opacity: 0 },
            { scale: 1, opacity: 1, duration: 1.2, ease: "power2.out" },
            "-=0.5"
          )
          .fromTo(
            zoomTitle3Ref.current,
            { opacity: 0, scale: 0.9 },
            { opacity: 1, scale: 1, duration: 1.0, ease: "power2.out" },
            "-=0.6"
          )
          // Palier 4 : Iris cinématographique vers la fin
          .to(
            zoomLayer3Ref.current,
            {
              scale: 2.1,
              opacity: 0,
              duration: 1.4,
              ease: "power2.inOut",
            },
            "+=0.4"
          )
          .fromTo(
            irisContentRef.current,
            { clipPath: "circle(0% at 50% 50%)", opacity: 0 },
            {
              clipPath: "circle(95% at 50% 50%)",
              opacity: 1,
              duration: 1.8,
              ease: "power2.inOut",
            },
            "-=0.8"
          );
      }

      // ══════════════════════════════════════════════════════
      // 6. ACTE VI — L'ÉPILOGUE : RALENTI MAJESTUEUX & HORIZON SOLAIRE
      //    Pacing étiré, respiration noble et signature d'orfèvrerie
      // ══════════════════════════════════════════════════════
      if (finaleRef.current) {
        ScrollTrigger.create({
          trigger: finaleRef.current,
          start: "top 60%",
          end: "bottom bottom",
          onEnter: () => updateActiveChapter(5),
          onEnterBack: () => updateActiveChapter(5),
        });

        const finaleTl = gsap.timeline({
          scrollTrigger: {
            trigger: finaleRef.current,
            start: "top 70%",
            end: "bottom 30%",
            scrub: 1.5,
          },
        });

        if (finaleTitleRef.current) {
          finaleTl.fromTo(
            finaleTitleRef.current,
            { y: 80, opacity: 0, scale: 0.9 },
            { y: 0, opacity: 1, scale: 1, duration: 1.2, ease: "power3.out" },
            0
          );
        }

        if (finaleTextRef.current) {
          finaleTl.fromTo(
            finaleTextRef.current,
            { y: 50, opacity: 0 },
            { y: 0, opacity: 1, duration: 1.0, ease: "power2.out" },
            0.3
          );
        }

        if (finaleCtaRef.current) {
          finaleTl.fromTo(
            finaleCtaRef.current,
            { y: 40, opacity: 0 },
            { y: 0, opacity: 1, duration: 1.0, ease: "power2.out" },
            0.6
          );
        }
      }
    }, containerRef);

    // ══════════════════════════════════════════════════════
    // MOTEUR 3D LERP HAUTE PERFORMANCE DIRECT GPU (120 FPS)
    // ══════════════════════════════════════════════════════
    let mouseX = 0;
    let mouseY = 0;
    let currentTiltX = 0;
    let currentTiltY = 0;
    let rafId: number;

    const isMobileViewport = typeof window !== "undefined" && window.innerWidth < 768;

    const handleMove = (e: MouseEvent) => {
      mouseX = (e.clientX / window.innerWidth - 0.5) * 2;
      mouseY = (e.clientY / window.innerHeight - 0.5) * 2;
    };

    const update3DTilt = () => {
      currentTiltX += (mouseX - currentTiltX) * 0.08;
      currentTiltY += (mouseY - currentTiltY) * 0.08;

      const tiltCards = document.querySelectorAll<HTMLElement>(".gallery-drift-img");
      tiltCards.forEach((card) => {
        const rx = currentTiltY * -7;
        const ry = currentTiltX * 7;
        card.style.transform = `perspective(1400px) rotateX(${rx.toFixed(2)}deg) rotateY(${ry.toFixed(2)}deg) translateZ(35px)`;
      });

      const tiltTexts = document.querySelectorAll<HTMLElement>(".gallery-drift-text");
      tiltTexts.forEach((txt) => {
        const rx = currentTiltY * -4.5;
        const ry = currentTiltX * 4.5;
        txt.style.transform = `perspective(1400px) rotateX(${rx.toFixed(2)}deg) rotateY(${ry.toFixed(2)}deg) translateZ(85px)`;
      });

      const atmoCards = document.querySelectorAll<HTMLElement>(".atmo-tilt-card");
      atmoCards.forEach((card) => {
        const rx = currentTiltY * -6;
        const ry = currentTiltX * 6;
        card.style.transform = `perspective(1200px) rotateX(${rx.toFixed(2)}deg) rotateY(${ry.toFixed(2)}deg)`;
      });

      rafId = requestAnimationFrame(update3DTilt);
    };

    if (!isMobileViewport) {
      window.addEventListener("mousemove", handleMove, { passive: true });
      rafId = requestAnimationFrame(update3DTilt);
    }

    return () => {
      if (!isMobileViewport) {
        window.removeEventListener("mousemove", handleMove);
        cancelAnimationFrame(rafId);
      }
      ctx.revert();
    };
  }, [loading, updateActiveChapter]);

  return (
    <div
      ref={containerRef}
      className="relative overflow-x-hidden selection:bg-[#C4623C] selection:text-[#FAF7F2] bg-[#F8F4EE] text-[#1C1714]"
    >
      {/* ─── IMPORT DES TYPOGRAPHIES ORIGINALES HAUTE COUTURE ─── */}
      <style jsx global>{`
        .font-italiana {
          font-family: var(--font-italiana), serif;
        }
        .font-syne {
          font-family: var(--font-syne), sans-serif;
        }

        /* ─── OSCILLATION ORGANIQUE DES PALMES & OMBRES SOLAIRES ─── */
        @keyframes palmShadowDrift {
          0%, 100% {
            transform: rotate(-1.5deg) scale(1) translateY(0);
          }
          50% {
            transform: rotate(2deg) scale(1.03) translateY(-12px);
          }
        }

        .animate-palm-drift {
          animation: palmShadowDrift 16s ease-in-out infinite;
        }

        @keyframes floatWordA {
          0%, 100% {
            transform: translateY(0px) rotate(0deg);
          }
          50% {
            transform: translateY(-14px) rotate(-1deg);
          }
        }
        @keyframes floatWordB {
          0%, 100% {
            transform: translateY(0px) rotate(0deg);
          }
          50% {
            transform: translateY(-18px) rotate(1deg);
          }
        }

        .float-word-1 {
          animation: floatWordA 7s ease-in-out infinite;
        }
        .float-word-2 {
          animation: floatWordB 8.5s ease-in-out infinite;
        }

        @keyframes solarRayShimmer {
          0%, 100% { opacity: 0.18; transform: rotate(15deg) scaleY(1); }
          50% { opacity: 0.32; transform: rotate(17deg) scaleY(1.08); }
        }
        .animate-solar-ray {
          animation: solarRayShimmer 12s ease-in-out infinite;
        }
      `}</style>

      {/* ─── OMBRE BOTANIQUE DE PALMIER EN FOND CONTINU ─── */}
      <div className="fixed inset-0 pointer-events-none z-[1] overflow-hidden select-none opacity-40">
        <div className="absolute -top-24 -right-24 w-[55vw] h-[55vw] max-w-[800px] max-h-[800px] text-[#C4623C]/10 animate-palm-drift">
          <PalmTreeIcon className="w-full h-full" strokeWidth={0.8} />
        </div>
        <div className="absolute top-[45%] -left-32 w-[60vw] h-[60vw] max-w-[900px] max-h-[900px] text-[#D4A348]/10 animate-palm-drift" style={{ animationDelay: "-6s" }}>
          <PalmTreeIcon className="w-full h-full rotate-45" strokeWidth={0.7} />
        </div>
        <div className="absolute bottom-[5%] -right-20 w-[45vw] h-[45vw] max-w-[650px] max-h-[650px] text-[#1E3F38]/10 animate-palm-drift" style={{ animationDelay: "-11s" }}>
          <PalmTreeIcon className="w-full h-full -rotate-12" strokeWidth={0.8} />
        </div>
      </div>

      {/* ─── GRAIN MINÉRAL TACTILE SOLAIRE ─── */}
      <div className="fixed inset-0 pointer-events-none z-[70] bg-noise opacity-30 mix-blend-multiply" />

      {/* ─── BARRE HAUTE SOLAIRE & PROGRESSION CONTINU ─── */}
      <div className="sticky top-0 z-[80] border-b border-[#E6DDD0] bg-[#FAF7F2]/90 backdrop-blur-md px-6 md:px-14 py-3 flex items-center justify-between text-xs text-[#1C1714]">
        <div className="flex items-center gap-3">
          <Link
            href="/"
            className="inline-flex items-center gap-2 uppercase tracking-[0.2em] font-semibold text-[#1C1714] hover:text-terracotta-deep transition-colors font-syne"
          >
            <PalmTreeIcon className="w-4 h-4 text-terracotta-deep" strokeWidth={1.4} />
            <span className="hidden sm:inline">Palace Solaire</span>
          </Link>

          <Link
            href="/classique"
            className="inline-flex items-center gap-1.5 uppercase tracking-[0.16em] text-[11px] font-medium text-[#7A6C62] hover:text-terracotta-deep transition-colors font-syne border border-[#E6DDD0] px-2.5 py-1"
            title="Consulter la vitrine classique"
          >
            <span>Vitrine classique</span>
            <ArrowUpRight className="w-3 h-3" />
          </Link>
        </div>

        {/* Chapitres Épurés avec Icône Palme */}
        <div className="hidden lg:flex items-center gap-6 text-[11px] font-mono tracking-[0.2em] text-[#7A6C62]">
          {CHAPTERS.map((chap, idx) => (
            <button
              key={chap.id}
              onClick={() => scrollToChapter(idx)}
              className={`inline-flex items-center gap-1.5 transition-all duration-300 cursor-pointer ${
                activeChapter === idx
                  ? "text-terracotta-deep font-bold scale-105"
                  : "hover:text-[#1C1714]"
              }`}
            >
              <span className="opacity-50 font-sans">{chap.id}</span>
              <span>{chap.label}</span>
              {activeChapter === idx && (
                <PalmTreeIcon className="w-3 h-3 text-terracotta-deep" strokeWidth={1.5} />
              )}
            </button>
          ))}
        </div>

        {/* Ambiance Lagunaire Solaire */}
        <button
          onClick={toggleSound}
          className="inline-flex items-center gap-2.5 text-[11px] uppercase tracking-[0.2em] font-mono text-[#5F554E] hover:text-terracotta-deep transition-colors cursor-pointer group"
          title="Murmure de houle lagunaire et brise d'Assinie"
        >
          <div className="flex items-end gap-[2px] h-3 w-4">
            <span className={`w-[2px] bg-[#C4623C] transition-all ${soundActive ? "h-3 animate-pulse" : "h-1"}`} />
            <span className={`w-[2px] bg-[#C4623C] transition-all ${soundActive ? "h-2.5 animate-pulse" : "h-1.5"}`} />
            <span className={`w-[2px] bg-[#C4623C] transition-all ${soundActive ? "h-3.5 animate-pulse" : "h-2"}`} />
          </div>
          <span className="hidden sm:inline group-hover:text-terracotta-deep">
            {soundActive ? "Alizés Actifs" : "Alizés Silencieux"}
          </span>
        </button>

        {/* Filament de progression solaire (Terre Cuite → Or Rayonnant) */}
        <div
          ref={progressBarRef}
          className="absolute bottom-0 left-0 w-full h-[2px] origin-left will-change-transform pointer-events-none"
          style={{
            transform: "scaleX(0)",
            background: `linear-gradient(90deg, ${PALETTE.terracotta} 0%, ${PALETTE.solarGold} 100%)`,
            boxShadow: `0 0 10px ${PALETTE.solarGold}88`,
          }}
        />
      </div>

      {/* ═══════════════════════════════════════════════════════
          RIDEAU PRÉCHARGEUR SOLAIRE
      ═══════════════════════════════════════════════════════ */}
      <div
        className={`fixed inset-0 z-[95] flex transition-opacity duration-800 ${
          loading ? "opacity-100" : "opacity-0 pointer-events-none"
        }`}
      >
        <div
          className="w-1/2 h-full bg-[#FAF7F2] transition-transform duration-1000 ease-[cubic-bezier(0.77,0,0.175,1)]"
          style={{ transform: loading ? "translateX(0)" : "translateX(-100%)" }}
        />
        <div
          className="w-1/2 h-full bg-[#FAF7F2] transition-transform duration-1000 ease-[cubic-bezier(0.77,0,0.175,1)]"
          style={{ transform: loading ? "translateX(0)" : "translateX(100%)" }}
        />

        <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none z-10 text-[#1C1714]">
          <PalmSeal size={72} className="text-terracotta-deep mb-4" />
          <span className="text-[11px] tracking-[0.45em] uppercase text-[#7A6C62] font-syne mb-2">
            La Maison d&apos;Akoula
          </span>
          <div className="text-8xl md:text-9xl font-normal tracking-tight tabular-nums mb-4 font-italiana text-terracotta-deep">
            {progress.toString().padStart(2, "0")}
          </div>
          <div className="w-24 h-px bg-[#E6DDD0] mb-4" />
          <span className="text-sm italic tracking-wide text-[#5F554E] font-serif">
            « Là où la lumière solaire embrasse la lagune »
          </span>
        </div>
      </div>

      {/* ═══════════════════════════════════════════════════════════════
          ACTE I — LE SEUIL & LA TRAVERSÉE DU "O" AVEC PLONGÉE 3D VERTIGINEUSE
      ═══════════════════════════════════════════════════════════════ */}
      <section
        ref={portalRef}
        className="relative h-screen w-full overflow-hidden bg-[#F8F4EE]"
        style={{ perspective: "1300px" }}
      >
        {/* Scène crépusculaire dévoilée en plongée 3D vertigineuse */}
        <div
          ref={portalBgRef}
          className="absolute inset-0 opacity-0 will-change-transform"
          style={{ transformStyle: "preserve-3d" }}
        >
          <div className="relative w-full h-full">
            <Image
              src="/images/cinematic/portal-twilight.jpg"
              alt="Pirogue sur la lagune d'Assinie"
              fill
              priority
              sizes="100vw"
              className="object-cover object-center"
            />
            {/* Voile solaire chaud et profond */}
            <div
              className="absolute inset-0"
              style={{
                background: `linear-gradient(180deg, rgba(248,244,238,0.15) 0%, rgba(28,23,20,0.1) 40%, rgba(28,23,20,0.7) 100%)`,
              }}
            />
          </div>

          {/* Calque de scintillements solaires plongeant */}
          <div
            ref={portalWaterDiveRef}
            className="absolute inset-0 pointer-events-none opacity-0 will-change-transform mix-blend-screen"
            style={{
              background: `radial-gradient(ellipse at 50% 80%, rgba(236,195,111,0.4) 0%, transparent 70%)`,
            }}
          />

          <div className="absolute inset-0 flex flex-col items-center justify-end pb-24 md:pb-28 px-6 text-center z-20 pointer-events-none text-[#FAF7F2]">
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-black/40 backdrop-blur-md border border-[#D4A348]/40 mb-3">
              <PalmTreeIcon className="w-3.5 h-3.5 text-[#ECC36F]" />
              <span className="text-[11px] tracking-[0.35em] uppercase text-[#ECC36F] font-mono">
                Acte I · Le Passage du Seuil
              </span>
            </div>
            <h2 className="text-3xl md:text-6xl font-normal tracking-wide max-w-3xl leading-snug mb-3 font-italiana text-[#FAF7F2] drop-shadow-lg">
              L&apos;instant suspendu entre deux horizons.
            </h2>
            <p className="text-xs uppercase tracking-[0.3em] text-[#EFE8DC] font-syne flex items-center gap-2">
              <span>Plongez vers la lagune</span>
              <span>↓</span>
            </p>
          </div>
        </div>

        {/* Composition typographique royale bespoke : A · K · O · U · L · A */}
        <div className="absolute inset-0 flex flex-col items-center justify-center z-10 px-4 pointer-events-none text-[#1C1714]">
          <div ref={portalEmblemRef} className="mb-6 md:mb-10 flex flex-col items-center text-center">
            {/* Sceau Botanique Palmier Solaire */}
            <PalmSeal size={52} className="text-terracotta-deep mb-3" />
            <span className="text-[11px] md:text-[12px] tracking-[0.45em] uppercase text-[#7A6C62] font-syne font-semibold">
              Le Palace d&apos;Assinie-Mafia
            </span>
            <div className="flex items-center gap-3 mt-1.5 text-xs italic tracking-wider text-terracotta-deep font-serif">
              <PalmBranchIcon className="w-6 h-3 text-terracotta-deep" />
              <span>Faites défiler pour traverser le portail de lumière</span>
              <PalmBranchIcon className="w-6 h-3 text-terracotta-deep scale-x-[-1]" />
            </div>
          </div>

          <div
            ref={portalLettersRef}
            className="flex items-center justify-center gap-[1.5vw] md:gap-[2.5vw] will-change-transform select-none font-italiana text-[#1C1714]"
          >
            <span className="portal-char inline-block text-[19vw] md:text-[16vw] font-normal leading-none tracking-tight">
              A
            </span>
            <span className="portal-char inline-block text-[19vw] md:text-[16vw] font-normal leading-none tracking-tight">
              K
            </span>

            {/* O — HUBLOT DE LUMIÈRE DU VOYAGE */}
            <span className="portal-char char-center-o relative inline-flex items-center justify-center text-[19vw] md:text-[16vw] font-normal leading-none tracking-tight text-terracotta-deep">
              O
              <span className="absolute w-[32%] h-[46%] rounded-full border-2 border-[#D4A348] pointer-events-none" />
              <PalmTreeIcon className="absolute w-[18%] h-[18%] text-[#D4A348] pointer-events-none" />
            </span>

            <span className="portal-char inline-block text-[19vw] md:text-[16vw] font-normal leading-none tracking-tight">
              U
            </span>
            <span className="portal-char inline-block text-[19vw] md:text-[16vw] font-normal leading-none tracking-tight">
              L
            </span>
            <span className="portal-char inline-block text-[19vw] md:text-[16vw] font-normal leading-none tracking-tight">
              A
            </span>
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════════════
          TRANSITION BRUTALE 01 : LA FAILLE GÉOMÉTRIQUE SOLAIRE
          (Coupure chirurgicale et marquage brutal entre le Seuil et la Terre Sauvage)
      ═══════════════════════════════════════════════════════════════ */}
      <section
        ref={brutalSlice1Ref}
        className="relative w-full h-[24vh] md:h-[30vh] overflow-hidden bg-[#1C1714] flex items-center justify-center z-40 -mt-2"
        style={{
          clipPath: "polygon(0 0, 100% 4vw, 100% 100%, 0 calc(100% - 4vw))",
        }}
      >
        {/* Lame Gauche Terracotta */}
        <div className="blade-left absolute left-0 top-0 bottom-0 w-1/2 bg-[#C4623C] will-change-transform flex items-center justify-end pr-8">
          <div className="w-16 h-1 bg-[#FAF7F2]" />
        </div>

        {/* Lame Droite Or Solaire */}
        <div className="blade-right absolute right-0 top-0 bottom-0 w-1/2 bg-[#D4A348] will-change-transform flex items-center justify-start pl-8">
          <div className="w-16 h-1 bg-[#1C1714]" />
        </div>

        {/* Estampille Centrale de Rupture */}
        <div className="blade-stamp relative z-10 px-8 py-4 bg-[#1C1714] text-[#FAF7F2] border-2 border-[#ECC36F] shadow-2xl flex items-center gap-4 text-center will-change-transform">
          <PalmTreeIcon className="w-6 h-6 text-[#ECC36F]" />
          <span className="font-syne font-bold uppercase tracking-[0.35em] text-xs md:text-sm text-[#FAF7F2]">
            RUPTURE · IMMERSION TERRE SAUVAGE
          </span>
          <PalmTreeIcon className="w-6 h-6 text-[#ECC36F] scale-x-[-1]" />
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════════════
          ACTE II — LA TERRE SAUVAGE (Collage Asymétrique Solaire)
          Planches lumineuses dérivant sur fond organique minéral
      ═══════════════════════════════════════════════════════════════ */}
      <section
        ref={atmosphereRef}
        className="relative min-h-[135vh] pt-24 pb-36 px-6 md:px-16 overflow-hidden bg-gradient-to-b from-[#F8F4EE] via-[#EFE8DC] to-[#F8F4EE] text-[#1C1714]"
        style={{ perspective: "1200px" }}
      >
        {/* Typographie 2.5D d'arrière-plan en écriture sculptée solaire */}
        <div className="absolute inset-0 pointer-events-none overflow-hidden select-none z-0">
          <span
            className="bg-atmosphere-typo absolute top-[6%] -left-6 text-[22vw] font-italiana font-normal tracking-wider leading-none select-none pointer-events-none will-change-transform"
            style={{
              WebkitTextStroke: "2px rgba(196, 98, 60, 0.35)",
              color: "rgba(196, 98, 60, 0.05)",
            }}
          >
            ASSINIE
          </span>
          <span
            className="bg-atmosphere-typo absolute top-[52%] -right-10 text-[22vw] font-italiana font-normal tracking-wider leading-none select-none pointer-events-none will-change-transform"
            style={{
              WebkitTextStroke: "2px rgba(212, 163, 72, 0.35)",
              color: "rgba(212, 163, 72, 0.05)",
            }}
          >
            LAGUNE
          </span>
        </div>

        {/* Titre éditorial flottant */}
        <div className="max-w-4xl mb-20 lg:ml-16 relative z-20">
          <div className="inline-flex items-center gap-2 text-[11px] tracking-[0.35em] uppercase text-terracotta-deep font-syne font-semibold mb-3">
            <PalmTreeIcon className="w-3.5 h-3.5 text-terracotta-deep" />
            <span>Acte II · La Terre Sauvage</span>
          </div>
          <h2 className="text-4xl sm:text-6xl md:text-7xl font-normal font-italiana leading-[1.08] text-[#1C1714]">
            Quand les éléments dictent{" "}
            <span className="italic text-terracotta-deep">l&apos;architecture</span>.
          </h2>
        </div>

        {/* Composition Asymétrique Multi-Axes avec Ombres Solaires */}
        <div className="relative w-full max-w-7xl mx-auto min-h-[105vh] z-10">
          {/* Planche 1 : Portrait Canopée Cocoteraie */}
          <div
            data-parallax-y="-1.8"
            data-parallax-rotate="-2"
            className="atmo-tilt-card absolute left-0 top-[2%] w-[85%] md:w-[42%] aspect-[3/4] shadow-[0_25px_50px_-12px_rgba(70,45,25,0.2)] z-20 will-change-transform bg-white border border-[#E6DDD0] transition-shadow duration-300"
          >
            <Image
              src="/images/la-cocoteraie.jpg"
              alt="Cocoteraie d'Assinie"
              fill
              sizes="(max-width: 768px) 85vw, 42vw"
              className="object-cover"
            />
            <div className="absolute bottom-4 left-4 right-4 bg-[#FAF7F2]/95 backdrop-blur-md p-3.5 text-[11px] text-[#1C1714] font-syne uppercase tracking-[0.2em] flex justify-between border border-[#E6DDD0]">
              <span className="text-terracotta-deep font-semibold flex items-center gap-1.5">
                <PalmTreeIcon className="w-3 h-3 text-terracotta-deep" />
                I · La Canopée Émeraude
              </span>
              <span className="text-[#7A6C62]">Forêt Indigène</span>
            </div>
          </div>

          {/* Planche 2 : Panorama Miroir Lagunaire */}
          <div
            data-parallax-y="1.4"
            data-parallax-rotate="1.5"
            className="atmo-tilt-card absolute right-0 top-[12%] w-[90%] md:w-[54%] aspect-[16/9] shadow-[0_25px_50px_-12px_rgba(70,45,25,0.2)] z-10 will-change-transform bg-white border border-[#E6DDD0] transition-shadow duration-300"
          >
            <Image
              src="/images/hero-lagune.jpg"
              alt="Miroir de la lagune"
              fill
              sizes="(max-width: 768px) 90vw, 54vw"
              className="object-cover"
            />
            <div className="absolute bottom-4 left-4 right-4 bg-[#FAF7F2]/95 backdrop-blur-md p-3.5 text-[11px] text-[#1C1714] font-syne uppercase tracking-[0.2em] flex justify-between border border-[#E6DDD0]">
              <span className="text-terracotta-deep font-semibold flex items-center gap-1.5">
                <PalmTreeIcon className="w-3 h-3 text-terracotta-deep" />
                II · L&apos;Onde Miroir
              </span>
              <span className="text-[#7A6C62]">Eau Douce Sans Ride</span>
            </div>
          </div>

          {/* Planche 3 : Carré Soirée & Chandelles */}
          <div
            data-parallax-y="-2.5"
            data-parallax-rotate="2"
            className="atmo-tilt-card absolute left-[15%] md:left-[28%] top-[50%] w-[75%] md:w-[38%] aspect-square shadow-[0_25px_50px_-12px_rgba(70,45,25,0.22)] z-30 will-change-transform bg-white border border-[#E6DDD0] transition-shadow duration-300"
          >
            <Image
              src="/images/restaurant-lagune.jpg"
              alt="Restaurant au coucher de soleil"
              fill
              sizes="(max-width: 768px) 75vw, 38vw"
              className="object-cover"
            />
            <div className="absolute bottom-4 left-4 right-4 bg-[#FAF7F2]/95 backdrop-blur-md p-3.5 text-[11px] text-[#1C1714] font-syne uppercase tracking-[0.2em] flex justify-between border border-[#E6DDD0]">
              <span className="text-terracotta-deep font-semibold flex items-center gap-1.5">
                <PalmTreeIcon className="w-3 h-3 text-terracotta-deep" />
                III · La Table du Crépuscule
              </span>
              <span className="text-[#7A6C62]">Terre Cuite &amp; Ambre</span>
            </div>
          </div>

          {/* Planche 4 : Totem Teck & Architecture */}
          <div
            data-parallax-y="2.0"
            data-parallax-rotate="-1"
            className="atmo-tilt-card absolute right-[4%] top-[62%] w-[70%] md:w-[35%] aspect-[4/5] shadow-[0_25px_50px_-12px_rgba(70,45,25,0.2)] z-20 will-change-transform bg-white border border-[#E6DDD0] transition-shadow duration-300"
          >
            <Image
              src="/images/villa-akoula.jpg"
              alt="Villa Akoula"
              fill
              sizes="(max-width: 768px) 70vw, 35vw"
              className="object-cover"
            />
            <div className="absolute bottom-4 left-4 right-4 bg-[#FAF7F2]/95 backdrop-blur-md p-3.5 text-[11px] text-[#1C1714] font-syne uppercase tracking-[0.2em] flex justify-between border border-[#E6DDD0]">
              <span className="text-terracotta-deep font-semibold flex items-center gap-1.5">
                <PalmTreeIcon className="w-3 h-3 text-terracotta-deep" />
                IV · L&apos;Enracinement
              </span>
              <span className="text-[#7A6C62]">Teck Massif Fumé</span>
            </div>
          </div>

          {/* Citation typographique flottante traversante */}
          <div
            data-parallax-y="-0.8"
            className="absolute left-[5%] md:left-[8%] top-[38%] z-40 max-w-sm pointer-events-none will-change-transform"
          >
            <div className="bg-[#FAF7F2]/95 backdrop-blur-md p-6 shadow-xl border border-[#E6DDD0]">
              <PalmBranchIcon className="w-8 h-3 text-terracotta-deep mb-2" />
              <p className="font-serif italic text-xl md:text-2xl text-[#1C1714] leading-snug">
                « L&apos;architecture ne s&apos;impose pas à Assinie. Elle écoute la lagune et s&apos;incline. »
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════════════
          TRANSITION BRUTALE 02 : LE CHOC DES PLAQUES GUILLOTINES
          (Trois dalles architecturales massives qui s'emboîtent au scroll)
      ═══════════════════════════════════════════════════════════════ */}
      <section
        ref={brutalSlice2Ref}
        className="relative w-full h-[28vh] md:h-[34vh] overflow-hidden bg-[#E8DC output / #EFE8DC] z-30 flex flex-col justify-between"
      >
        {/* Dalle 1 Terracotta */}
        <div className="slam-slab-1 w-full h-[32%] bg-[#C4623C] will-change-transform flex items-center justify-between px-8 md:px-16 text-[#FAF7F2] font-syne text-xs md:text-sm uppercase tracking-[0.3em]">
          <span className="font-bold flex items-center gap-2">
            <PalmTreeIcon className="w-4 h-4 text-[#ECC36F]" />
            ACTE III · SÉLECTION EXCLUSIVE
          </span>
          <span className="opacity-80">QUATRE PAVILLONS &amp; LA PLAGE</span>
        </div>

        {/* Dalle 2 Espresso Sombre */}
        <div className="slam-slab-2 w-full h-[36%] bg-[#1C1714] will-change-transform flex items-center justify-center text-center text-[#ECC36F] font-italiana text-2xl md:text-4xl tracking-widest border-y border-[#D4A348]/40">
          LES DEMEURES D&apos;AUTEUR
        </div>

        {/* Dalle 3 Or Solaire */}
        <div className="slam-slab-3 w-full h-[32%] bg-[#D4A348] will-change-transform flex items-center justify-between px-8 md:px-16 text-[#1C1714] font-syne text-xs md:text-sm uppercase tracking-[0.3em] font-semibold">
          <span>CHAQUE DEMEURE, SA LUMIÈRE</span>
          <DoublePalmIcon className="w-5 h-5 text-[#1C1714]" />
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════════════
          ACTE III — LES DEMEURES AVEC TYPOGRAPHIES FLOTTANTES LISIBLES
          (Chaque mot flotte de manière claire, aérée, sans collision !)
      ═══════════════════════════════════════════════════════════════ */}
      <section
        ref={galleryPinRef}
        className="relative overflow-hidden bg-[#F4EEE5] text-[#1C1714]"
      >
        {/* En-tête de déambulation aéré */}
        <div className="absolute top-4 md:top-8 inset-x-4 md:inset-x-14 z-30 flex items-center justify-between pb-3 md:pb-4 border-b border-[#E0D5C5]">
          <div className="flex items-center gap-2 text-[11px] md:text-xs uppercase tracking-[0.25em] md:tracking-[0.35em] text-[#5F554E] font-syne font-semibold truncate mr-2">
            <PalmTreeIcon className="w-3.5 h-3.5 md:w-4 md:h-4 text-terracotta-deep shrink-0" />
            <span className="truncate">Acte III · Déambulation des Demeures</span>
          </div>
          <span className="text-[10px] md:text-[11px] font-mono uppercase text-terracotta-deep tracking-[0.2em] md:tracking-[0.25em] bg-white/80 px-2.5 md:px-3 py-1 rounded-full border border-[#E0D5C5] shrink-0">
            4 Pavillons &amp; Beach Club
          </span>
        </div>

        <div
          ref={galleryTrackRef}
          className="flex items-center gap-8 sm:gap-14 md:gap-32 h-screen will-change-transform px-4 sm:px-8 md:px-20"
        >
          {/* Entrée monumentale de la galerie */}
          <div className="flex-shrink-0 w-[85vw] max-w-[340px] md:max-w-none md:w-[38vw] flex flex-col justify-center relative z-20 pl-2 md:pl-4">
            <div className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.35em] text-terracotta-deep mb-3 md:mb-4 font-syne font-semibold">
              <PalmBranchIcon className="w-5 h-2.5 md:w-6 md:h-3 text-terracotta-deep" />
              <span>Collection Privée</span>
            </div>
            <div className="text-4xl sm:text-5xl md:text-7xl lg:text-8xl font-normal font-italiana leading-[0.95] mb-4 md:mb-6 text-[#1C1714]">
              Les Demeures
            </div>
            <p className="text-xs sm:text-sm md:text-base text-[#5F554E] font-light leading-relaxed max-w-md">
              Chaque pavillon est une respiration singulière. Aucun n&apos;obéit à la même géométrie.
              Leurs noms flottent au zénith de leurs toitures.
            </p>
            <div className="mt-6 md:mt-8 text-xs tracking-[0.3em] uppercase text-[#7A6C62] font-syne flex items-center gap-3">
              <span>Déambulation latérale</span>
              <span className="text-terracotta-deep font-bold">——→</span>
            </div>
          </div>

          {/* DEMEURE 01 : Pavillon Lagune (Typo Flottante Lisible LAGUNE) */}
          <div
            className="flex-shrink-0 w-[86vw] max-w-[350px] md:max-w-none md:w-[65vw] h-[78vh] md:h-[82vh] relative flex flex-col justify-center items-center"
            style={{ perspective: "1400px", transformStyle: "preserve-3d" }}
          >
            {/* Typographie Flottante Lisible Décrochée en Hauteur */}
            <div className="floating-demeure-typo float-word-1 w-full flex items-center justify-between px-2 md:px-6 mb-2 md:mb-4 z-0 pointer-events-none select-none">
              <div className="flex items-center gap-2 md:gap-3">
                <PalmTreeIcon className="w-6 h-6 md:w-8 md:h-8 text-[#C4623C]/60" />
                <span
                  className="text-[8vw] md:text-[10vw] font-italiana font-normal tracking-[0.2em] md:tracking-[0.25em] leading-none"
                  style={{
                    WebkitTextStroke: "1.5px rgba(196, 98, 60, 0.6)",
                    color: "rgba(196, 98, 60, 0.18)",
                  }}
                >
                  LAGUNE
                </span>
              </div>
              <span className="text-[11px] font-mono tracking-[0.3em] text-terracotta-deep uppercase hidden md:inline">
                01 · SUR PILOTIS
              </span>
            </div>

            <div className="relative w-full flex items-center justify-center">
              {/* Pastille Coordonnées 3D Flottante */}
              <div className="gallery-drift-chip absolute z-30 top-1 left-2 md:top-2 md:left-6 px-2.5 py-1 md:px-3.5 md:py-1.5 bg-[#FAF7F2]/95 backdrop-blur-md border border-[#C4623C]/50 text-[10px] md:text-[11px] font-mono uppercase tracking-[0.2em] md:tracking-[0.25em] text-terracotta-deep shadow-lg pointer-events-none will-change-transform">
                05° 12′ N · 03° 17′ W · VUE LAGUNE
              </div>

              {/* Image Déambulatoire */}
              <div className="gallery-drift-img relative z-10 w-[90%] md:w-[62%] aspect-[16/10] overflow-hidden border border-[#D8CEBE] shadow-[0_25px_50px_-12px_rgba(70,45,25,0.25)] will-change-transform translate-x-0 md:-translate-x-8">
                <Image
                  src="/images/pavillon-lagune.jpg"
                  alt="Pavillon Lagune"
                  fill
                  sizes="(max-width: 768px) 84vw, 55vw"
                  className="object-cover transition-transform duration-700 hover:scale-105"
                />
              </div>

              {/* Cartouche Éditorial Découplé */}
              <div className="gallery-drift-text absolute z-20 left-3 right-3 md:left-auto md:right-2 w-auto md:w-[44%] -bottom-2 md:bottom-2 bg-white/95 backdrop-blur-xl border border-[#D8CEBE] p-4 sm:p-5 md:p-8 shadow-xl will-change-transform">
                <div className="flex justify-between items-center text-xs font-syne uppercase text-[#7A6C62] border-b border-[#E6DDD0] pb-2 md:pb-3 mb-2 md:mb-3">
                  <span className="text-terracotta-deep font-italiana text-xl md:text-2xl">Planche I</span>
                  <span className="text-[10px] md:text-[11px] tracking-[0.2em]">180 m² · Sur Pilotis</span>
                </div>
                <h3 className="text-xl md:text-3xl font-italiana text-[#1C1714] mb-1.5 md:mb-2">Pavillon Lagune</h3>
                <p className="text-[11px] md:text-sm text-[#5F554E] font-light leading-relaxed mb-3 md:mb-4 line-clamp-2 md:line-clamp-none">
                  Suspendu au-dessus des eaux calmes d&apos;Assinie dans une intimité souveraine.
                </p>
                <Link
                  href="/reservation?room=pavillon-lagune"
                  className="inline-flex items-center gap-2 text-[11px] md:text-xs uppercase tracking-[0.2em] font-syne text-terracotta-deep hover:text-[#1C1714] transition-colors font-semibold"
                >
                  <span>Explorer la Demeure</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>
          </div>

          {/* DEMEURE 02 : Suite Prestige (Typo Flottante Lisible PRESTIGE) */}
          <div
            className="flex-shrink-0 w-[86vw] max-w-[350px] md:max-w-none md:w-[50vw] h-[78vh] md:h-[85vh] relative flex flex-col justify-center items-center"
            style={{ perspective: "1400px", transformStyle: "preserve-3d" }}
          >
            {/* Typographie Flottante Lisible Décrochée en Hauteur */}
            <div className="floating-demeure-typo float-word-2 w-full flex items-center justify-between px-2 md:px-4 mb-2 md:mb-3 z-0 pointer-events-none select-none">
              <div className="flex items-center gap-2 md:gap-3">
                <PalmTreeIcon className="w-6 h-6 md:w-8 md:h-8 text-[#D4A348]/70" />
                <span
                  className="text-[8vw] md:text-[10vw] font-italiana font-normal tracking-[0.2em] md:tracking-[0.25em] leading-none"
                  style={{
                    WebkitTextStroke: "1.5px rgba(212, 163, 72, 0.6)",
                    color: "rgba(212, 163, 72, 0.18)",
                  }}
                >
                  PRESTIGE
                </span>
              </div>
              <span className="text-[11px] font-mono tracking-[0.3em] text-gold-deep uppercase hidden md:inline">
                02 · CANOPÉE
              </span>
            </div>

            <div className="relative w-full flex items-center justify-center">
              <div className="gallery-drift-chip absolute z-30 top-1 left-2 md:top-4 md:left-4 px-2.5 py-1 md:px-3.5 md:py-1.5 bg-[#FAF7F2]/95 backdrop-blur-md border border-[#D4A348]/60 text-[10px] md:text-[11px] font-mono uppercase tracking-[0.2em] md:tracking-[0.25em] text-gold-deep shadow-lg pointer-events-none will-change-transform">
                CANOPÉE &amp; LIN BRUT · 220 M²
              </div>

              <div className="gallery-drift-img relative z-10 w-[80%] md:w-[60%] aspect-[3/4] overflow-hidden border border-[#D8CEBE] shadow-[0_25px_50px_-12px_rgba(70,45,25,0.25)] will-change-transform translate-x-0 md:translate-x-6">
                <Image
                  src="/images/suite-prestige.jpg"
                  alt="Suite Prestige"
                  fill
                  sizes="(max-width: 768px) 72vw, 35vw"
                  className="object-cover transition-transform duration-700 hover:scale-105"
                />
              </div>

              <div className="gallery-drift-text absolute z-20 left-3 right-3 md:right-auto md:left-[-1rem] w-auto md:w-[58%] -bottom-2 md:bottom-4 bg-white/95 backdrop-blur-xl border border-[#D8CEBE] p-4 sm:p-5 md:p-8 shadow-xl will-change-transform">
                <div className="flex justify-between items-center text-xs font-syne uppercase text-[#7A6C62] border-b border-[#E6DDD0] pb-2 md:pb-3 mb-2 md:mb-3">
                  <span className="text-gold-deep font-italiana text-xl md:text-2xl">Planche II</span>
                  <span className="text-[10px] md:text-[11px] tracking-[0.2em]">220 m² · Vue Canopée</span>
                </div>
                <h3 className="text-xl md:text-3xl font-italiana text-[#1C1714] mb-1.5 md:mb-2">Suite Prestige</h3>
                <p className="text-[11px] md:text-sm text-[#5F554E] font-light leading-relaxed mb-3 md:mb-4 line-clamp-2 md:line-clamp-none">
                  Canopée et voilages de lin brut, un sanctuaire de lumière filtrée.
                </p>
                <Link
                  href="/reservation?room=suite-prestige"
                  className="inline-flex items-center gap-2 text-[11px] md:text-xs uppercase tracking-[0.2em] font-syne text-gold-deep hover:text-[#1C1714] transition-colors font-semibold"
                >
                  <span>Explorer la Suite</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>
          </div>

          {/* DEMEURE 03 : Suite Océan (Typo Flottante Lisible OCÉAN) */}
          <div
            className="flex-shrink-0 w-[86vw] max-w-[350px] md:max-w-none md:w-[62vw] h-[78vh] md:h-[82vh] relative flex flex-col justify-center items-center"
            style={{ perspective: "1400px", transformStyle: "preserve-3d" }}
          >
            <div className="floating-demeure-typo float-word-1 w-full flex items-center justify-between px-2 md:px-6 mb-2 md:mb-3 z-0 pointer-events-none select-none">
              <div className="flex items-center gap-2 md:gap-3">
                <PalmTreeIcon className="w-6 h-6 md:w-8 md:h-8 text-[#1E3F38]/70" />
                <span
                  className="text-[8vw] md:text-[10vw] font-italiana font-normal tracking-[0.2em] md:tracking-[0.25em] leading-none"
                  style={{
                    WebkitTextStroke: "1.5px rgba(30, 63, 56, 0.6)",
                    color: "rgba(30, 63, 56, 0.18)",
                  }}
                >
                  OCÉAN
                </span>
              </div>
              <span className="text-[11px] font-mono tracking-[0.3em] text-[#1E3F38] uppercase hidden md:inline">
                03 · FRONT DE MER
              </span>
            </div>

            <div className="relative w-full flex items-center justify-center">
              <div className="gallery-drift-chip absolute z-30 top-1 left-2 md:top-2 md:left-6 px-2.5 py-1 md:px-3.5 md:py-1.5 bg-[#FAF7F2]/95 backdrop-blur-md border border-[#1E3F38]/50 text-[10px] md:text-[11px] font-mono uppercase tracking-[0.2em] md:tracking-[0.25em] text-[#1E3F38] shadow-lg pointer-events-none will-change-transform">
                RESSAC ATLANTIQUE · FRONT DE MER
              </div>

              <div className="gallery-drift-img relative z-10 w-[90%] md:w-[64%] aspect-[16/10] -rotate-1 overflow-hidden border border-[#D8CEBE] shadow-[0_25px_50px_-12px_rgba(70,45,25,0.25)] will-change-transform translate-x-0 md:-translate-x-6">
                <Image
                  src="/images/suite-ocean.jpg"
                  alt="Suite Océan"
                  fill
                  sizes="(max-width: 768px) 82vw, 45vw"
                  className="object-cover transition-transform duration-700 hover:scale-105"
                />
              </div>

              <div className="gallery-drift-text absolute z-20 left-3 right-3 md:left-auto md:right-2 w-auto md:w-[48%] -bottom-2 md:bottom-2 bg-white/95 backdrop-blur-xl border border-[#D8CEBE] p-4 sm:p-5 md:p-8 shadow-xl rotate-1 will-change-transform">
                <div className="flex justify-between items-center text-xs font-syne uppercase text-[#7A6C62] border-b border-[#E6DDD0] pb-2 md:pb-3 mb-2 md:mb-3">
                  <span className="text-[#1E3F38] font-italiana text-xl md:text-2xl">Planche III</span>
                  <span className="text-[10px] md:text-[11px] tracking-[0.2em]">195 m² · Front de Mer</span>
                </div>
                <h3 className="text-xl md:text-3xl font-italiana text-[#1C1714] mb-1.5 md:mb-2">Suite Océan</h3>
                <p className="text-[11px] md:text-sm text-[#5F554E] font-light leading-relaxed mb-3 md:mb-4 line-clamp-2 md:line-clamp-none">
                  Face au ressac atlantique et aux embruns d&apos;Assinie au crépuscule.
                </p>
                <Link
                  href="/reservation?room=suite-ocean"
                  className="inline-flex items-center gap-2 text-[11px] md:text-xs uppercase tracking-[0.2em] font-syne text-[#1E3F38] hover:text-[#1C1714] transition-colors font-semibold"
                >
                  <span>Explorer la Suite</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>
          </div>

          {/* DEMEURE 04 : Villa Akoula (Typo Flottante Lisible AKOULA) */}
          <div
            className="flex-shrink-0 w-[86vw] max-w-[350px] md:max-w-none md:w-[72vw] h-[78vh] md:h-[85vh] relative flex flex-col justify-center items-center"
            style={{ perspective: "1400px", transformStyle: "preserve-3d" }}
          >
            <div className="floating-demeure-typo float-word-2 w-full flex items-center justify-between px-2 md:px-8 mb-2 md:mb-4 z-0 pointer-events-none select-none">
              <div className="flex items-center gap-2 md:gap-3">
                <PalmSeal size={32} className="text-terracotta-deep md:w-10 md:h-10" />
                <span
                  className="text-[8vw] md:text-[10vw] font-italiana font-normal tracking-[0.2em] md:tracking-[0.25em] leading-none"
                  style={{
                    WebkitTextStroke: "1.5px rgba(196, 98, 60, 0.6)",
                    color: "rgba(196, 98, 60, 0.2)",
                  }}
                >
                  AKOULA
                </span>
              </div>
              <span className="text-[11px] font-mono tracking-[0.3em] text-terracotta-deep uppercase hidden md:inline">
                04 · JOYAU ROYAL
              </span>
            </div>

            <div className="relative w-full flex items-center justify-center">
              <div className="gallery-drift-chip absolute z-30 top-1 left-2 md:top-4 md:left-8 px-2.5 py-1 md:px-3.5 md:py-1.5 bg-[#FAF7F2]/95 backdrop-blur-md border border-[#C4623C]/50 text-[10px] md:text-[11px] font-mono uppercase tracking-[0.2em] md:tracking-[0.25em] text-terracotta-deep shadow-lg pointer-events-none will-change-transform">
                RÉSIDENCE ROYALE · PATIO D&apos;EAU
              </div>

              <div className="gallery-drift-img relative z-10 w-[90%] md:w-[75%] aspect-[16/9] overflow-hidden border border-[#D8CEBE] shadow-[0_25px_50px_-12px_rgba(70,45,25,0.25)] will-change-transform translate-x-0 md:translate-x-4">
                <Image
                  src="/images/villa-akoula.jpg"
                  alt="Villa Akoula"
                  fill
                  sizes="(max-width: 768px) 88vw, 65vw"
                  className="object-cover transition-transform duration-700 hover:scale-105"
                />
              </div>

              <div className="gallery-drift-text absolute z-20 left-3 right-3 md:right-auto md:left-2 w-auto md:w-[48%] -bottom-2 md:bottom-4 bg-white/95 backdrop-blur-xl border border-[#D8CEBE] p-4 sm:p-5 md:p-8 shadow-xl will-change-transform">
                <div className="flex justify-between items-center text-xs font-syne uppercase text-[#7A6C62] border-b border-[#E6DDD0] pb-2 md:pb-3 mb-2 md:mb-3">
                  <span className="text-terracotta-deep font-italiana text-xl md:text-2xl">Planche IV — Le Joyau</span>
                  <span className="text-[10px] md:text-[11px] tracking-[0.2em]">450 m² · Piscine Privée</span>
                </div>
                <h3 className="text-xl md:text-4xl font-italiana text-[#1C1714] mb-1.5 md:mb-2">Villa Akoula</h3>
                <p className="text-[11px] md:text-sm text-[#5F554E] font-light leading-relaxed mb-3 md:mb-4 line-clamp-2 md:line-clamp-none">
                  Résidence royale d&apos;exception avec patio d&apos;eau et majordome sur demande.
                </p>
                <Link
                  href="/reservation?room=villa-akoula"
                  className="inline-flex items-center gap-2 text-[11px] md:text-xs uppercase tracking-[0.2em] font-syne text-terracotta-deep hover:text-[#1C1714] transition-colors font-semibold"
                >
                  <span>Explorer la Villa</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>
          </div>

          {/* DEMEURE 05 : Le Beach Club (Typo Flottante Lisible SABLE) */}
          <div
            className="flex-shrink-0 w-[86vw] max-w-[350px] md:max-w-none md:w-[58vw] h-[78vh] md:h-[80vh] relative flex flex-col justify-center items-center"
            style={{ perspective: "1400px", transformStyle: "preserve-3d" }}
          >
            <div className="floating-demeure-typo float-word-1 w-full flex items-center justify-between px-2 md:px-6 mb-2 md:mb-3 z-0 pointer-events-none select-none">
              <div className="flex items-center gap-2 md:gap-3">
                <PalmTreeIcon className="w-6 h-6 md:w-8 md:h-8 text-[#D4A348]/70" />
                <span
                  className="text-[8vw] md:text-[10vw] font-italiana font-normal tracking-[0.2em] md:tracking-[0.25em] leading-none"
                  style={{
                    WebkitTextStroke: "1.5px rgba(212, 163, 72, 0.6)",
                    color: "rgba(212, 163, 72, 0.18)",
                  }}
                >
                  SABLE
                </span>
              </div>
              <span className="text-[11px] font-mono tracking-[0.3em] text-gold-deep uppercase hidden md:inline">
                05 · BEACH CLUB
              </span>
            </div>

            <div className="relative w-full flex items-center justify-center">
              <div className="gallery-drift-chip absolute z-30 top-1 left-2 md:top-2 md:left-6 px-2.5 py-1 md:px-3.5 md:py-1.5 bg-[#FAF7F2]/95 backdrop-blur-md border border-[#D4A348]/50 text-[10px] md:text-[11px] font-mono uppercase tracking-[0.2em] md:tracking-[0.25em] text-gold-deep shadow-lg pointer-events-none will-change-transform">
                PLAGE PRIVÉE · ALIZÉS
              </div>

              <div className="gallery-drift-img relative z-10 w-[90%] md:w-[62%] aspect-[4/3] -rotate-1 overflow-hidden border border-[#D8CEBE] shadow-[0_25px_50px_-12px_rgba(70,45,25,0.25)] will-change-transform translate-x-0 md:-translate-x-6">
                <Image
                  src="/images/beach-club.jpg"
                  alt="Beach Club"
                  fill
                  sizes="(max-width: 768px) 82vw, 45vw"
                  className="object-cover transition-transform duration-700 hover:scale-105"
                />
              </div>

              <div className="gallery-drift-text absolute z-20 left-3 right-3 md:left-auto md:right-4 w-auto md:w-[44%] -bottom-2 md:bottom-2 bg-white/95 backdrop-blur-xl border border-[#D8CEBE] p-4 sm:p-5 md:p-8 shadow-xl will-change-transform">
                <div className="flex justify-between items-center text-xs font-syne uppercase text-[#7A6C62] border-b border-[#E6DDD0] pb-2 md:pb-3 mb-2 md:mb-3">
                  <span className="text-gold-deep font-italiana text-xl md:text-2xl">Planche V</span>
                  <span className="text-[10px] md:text-[11px] tracking-[0.2em]">Domaine Sable</span>
                </div>
                <h3 className="text-xl md:text-3xl font-italiana text-[#1C1714] mb-1.5 md:mb-2">Le Beach Club</h3>
                <p className="text-[11px] md:text-sm text-[#5F554E] font-light leading-relaxed mb-3 md:mb-4 line-clamp-2 md:line-clamp-none">
                  Cabanas face à l&apos;océan et cocktails d&apos;auteur sous les alizés.
                </p>
                <Link
                  href="/beach-club"
                  className="inline-flex items-center gap-2 text-[11px] md:text-xs uppercase tracking-[0.2em] font-syne text-gold-deep hover:text-[#1C1714] transition-colors font-semibold"
                >
                  <span>Explorer le Club</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>
          </div>

          {/* Fin d'exposition */}
          <div className="flex-shrink-0 w-[45vw] md:w-[30vw] flex flex-col justify-center text-[#7A6C62] font-mono text-xs uppercase tracking-[0.25em] pl-4">
            <DoublePalmIcon className="w-6 h-6 text-terracotta-deep mb-2" />
            <span>Fin de la collection</span>
            <div className="w-12 h-px bg-[#D8CEBE] mt-2" />
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════════════
          TRANSITION BRUTALE 03 : L'INVERSION ANGULAIRE DU PLAN
          (Coupure oblique avec cisaillement graphique puissant)
      ═══════════════════════════════════════════════════════ */}
      <section
        ref={brutalSlice3Ref}
        className="relative w-full h-[22vh] md:h-[26vh] overflow-hidden bg-[#1C1714] z-30 flex items-center justify-center"
        style={{
          clipPath: "polygon(0 0, 100% 5vw, 100% 100%, 0 calc(100% - 5vw))",
        }}
      >
        <div className="diagonal-slash-bar w-full h-full bg-gradient-to-r from-[#C4623C] via-[#D4A348] to-[#1E3F38] will-change-transform flex items-center justify-between px-8 md:px-20 text-[#FAF7F2]">
          <div className="flex items-center gap-3">
            <PalmTreeIcon className="w-6 h-6 text-white" />
            <span className="font-syne font-bold uppercase tracking-[0.3em] text-xs md:text-sm">
              RUPTURE 03 · CISAILLEMENT DES PERSPECTIVES
            </span>
          </div>
          <span className="font-mono text-xs tracking-widest hidden md:inline">
            Diptyque en contre-défilement
          </span>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════════════
          ACTE IV — LE DIPTYQUE ASYMÉTRIQUE CONTRA-SCROLL (60 / 40)
      ═══════════════════════════════════════════════════════ */}
      <section
        ref={splitRef}
        className="relative min-h-[110vh] overflow-hidden flex bg-[#EFE8DC] text-[#1C1714]"
      >
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none select-none z-0">
          <span
            className="text-[22vw] font-italiana font-normal tracking-wider select-none pointer-events-none leading-none"
            style={{
              WebkitTextStroke: "1.5px rgba(212, 163, 72, 0.35)",
              color: "rgba(212, 163, 72, 0.05)",
            }}
          >
            DIPTYQUE
          </span>
        </div>

        <div className="absolute top-8 left-1/2 -translate-x-1/2 z-20 flex items-center gap-2 text-[11px] tracking-[0.35em] uppercase text-[#7A6C62] font-syne font-semibold bg-white/70 px-4 py-1.5 rounded-full border border-[#D8CEBE]">
          <PalmTreeIcon className="w-3.5 h-3.5 text-terracotta-deep" />
          <span>Acte IV · Diptyque Opposé</span>
        </div>

        {/* Ligne médiane asymétrique */}
        <div className="absolute left-[60%] top-0 bottom-0 w-px bg-[#D8CEBE] z-10" />

        {/* Colonne Gauche (60%) */}
        <div className="w-[60%] overflow-hidden z-10">
          <div ref={splitLeftRef} className="will-change-transform py-20 space-y-20 px-6 md:px-12">
            {[
              { img: "/images/gallery-piscine.jpg", label: "I · Bassin Miroir sous les Palmes", h: "aspect-[16/9]", rot: "-rotate-1" },
              { img: "/images/akoula-kan.jpg", label: "II · Chaumière Vernaculaire & Ombre", h: "aspect-[4/5]", rot: "rotate-2" },
              { img: "/images/akoula-home.jpg", label: "III · Salons Intérieurs Feutrés", h: "aspect-[16/10]", rot: "-rotate-1" },
              { img: "/images/brunch.jpg", label: "IV · Buffets d'Abondance Tropicale", h: "aspect-[3/2]", rot: "rotate-1" },
            ].map((card, i) => (
              <div
                key={`contra-img-${i}`}
                className={`w-[90%] ml-auto shadow-xl transition-transform ${card.rot}`}
              >
                <div className={`relative ${card.h} overflow-hidden bg-white border border-[#D8CEBE]`}>
                  <Image
                    src={card.img}
                    alt={card.label}
                    fill
                    sizes="50vw"
                    className="object-cover"
                  />
                </div>
                <div className="flex items-center gap-2 mt-2">
                  <PalmTreeIcon className="w-3 h-3 text-terracotta-deep" />
                  <span className="text-[11px] uppercase tracking-[0.2em] text-[#5F554E] font-syne font-semibold">
                    {card.label}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Colonne Droite (40%) */}
        <div className="w-[40%] overflow-hidden z-10">
          <div ref={splitRightRef} className="will-change-transform py-20 space-y-20 px-6 md:px-10">
            {[
              {
                title: "Le silence est le luxe absolu de notre siècle.",
                text: "Dans un monde saturé de vacarme, Akoula offre le privilège souverain de n'entendre que le vent dans les palmes et l'eau qui s'écoule.",
              },
              {
                title: "L'artisanat ivoirien élevé au rang d'œuvre d'art.",
                text: "Chaque détail rend hommage aux matières nobles : iroko fendu, nattes tressées main, terre cuite patinée et fer forgé à l'ancienne.",
              },
              {
                title: "La rencontre unique entre lagune et océan.",
                text: "Une situation géographique sans équivalent, posée sur l'étroite langue de terre sauvage d'Assinie-Mafia.",
              },
              {
                title: "L'hospitalité bienveillante et invisible.",
                text: "Une attention de chaque instant, devançant vos attentes sans jamais rompre la paix de votre retraite.",
              },
            ].map((quote, i) => (
              <div
                key={`contra-txt-${i}`}
                className="flex flex-col justify-center min-h-[38vh]"
              >
                <h4 className="text-2xl sm:text-3xl md:text-4xl font-normal font-italiana text-[#1C1714] leading-tight mb-4">
                  {quote.title}
                </h4>
                <p className="text-xs md:text-sm text-[#5F554E] font-light leading-relaxed max-w-sm">
                  {quote.text}
                </p>
                <div className="w-12 h-px bg-[#C4623C] mt-6" />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════════════
          TRANSITION BRUTALE 04 : L'OBTURATEUR OPTIQUE CHOC
          (Quatre équerres massives qui se ferment avant le zoom macro)
      ═══════════════════════════════════════════════════════ */}
      <section
        ref={brutalSlice4Ref}
        className="relative w-full h-[22vh] md:h-[26vh] overflow-hidden bg-[#1C1714] z-30 flex items-center justify-center p-8"
      >
        <div className="relative w-full max-w-2xl h-full border border-[#D4A348]/40 flex items-center justify-center">
          <div className="shutter-bracket absolute top-2 left-2 w-6 h-6 border-t-2 border-l-2 border-[#ECC36F]" />
          <div className="shutter-bracket absolute top-2 right-2 w-6 h-6 border-t-2 border-r-2 border-[#ECC36F]" />
          <div className="shutter-bracket absolute bottom-2 left-2 w-6 h-6 border-b-2 border-l-2 border-[#ECC36F]" />
          <div className="shutter-bracket absolute bottom-2 right-2 w-6 h-6 border-b-2 border-r-2 border-[#ECC36F]" />

          <div className="text-center">
            <PalmTreeIcon className="w-6 h-6 text-[#ECC36F] mx-auto mb-2" />
            <span className="font-syne font-bold uppercase tracking-[0.35em] text-xs text-[#FAF7F2] block">
              MISE AU POINT CHIRURGICALE · TÉLÉMÉTRIE OPTIQUE
            </span>
            <span className="font-mono text-[11px] text-[#D4A348] tracking-widest mt-1 block">
              500M → 15M → 10CM
            </span>
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════════════
          ACTE V — ZOOM KINÉTIQUE DANS LA MATIÈRE (RALENTI À +=3000)
      ═══════════════════════════════════════════════════════ */}
      <section
        ref={zoomContainerRef}
        className="relative h-screen w-full overflow-hidden bg-[#161311] text-[#FAF7F2]"
      >
        {/* HUD Télémétrique de Zoom en Temps Réel */}
        <div
          ref={zoomTelemetryRef}
          className="absolute top-10 inset-x-8 md:inset-x-14 z-30 flex items-center justify-between border-b border-stone-800/80 pb-4 text-xs font-mono uppercase tracking-[0.3em] text-[#ECC36F]"
        >
          <div className="flex items-center gap-2">
            <PalmTreeIcon className="w-4 h-4 text-[#ECC36F]" />
            <span>Acte V · Plongée dans la Matière</span>
          </div>
          <span className="telemetry-data text-stone-300">500 M · 24 MM GRAND ANGLE · ÉCHELLE 1:10000</span>
        </div>

        {/* Palier 1 : Drone Aérien 500m */}
        <div
          ref={zoomLayer1Ref}
          className="absolute inset-0 flex flex-col items-center justify-center will-change-transform"
        >
          <div className="absolute inset-0">
            <Image
              src="/images/cinematic/aerial-drone.jpg"
              alt="Vue aérienne d'Assinie"
              fill
              sizes="100vw"
              className="object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#161311]/85 via-transparent to-[#161311]/40" />
          </div>

          <div className="relative z-10 text-center px-6 pointer-events-none">
            <h2
              ref={zoomTitle1Ref}
              className="text-5xl sm:text-7xl md:text-9xl font-normal font-italiana tracking-wide mb-4 will-change-transform text-[#FAF7F2]"
            >
              Le Territoire
            </h2>
            <p className="text-sm md:text-base max-w-lg mx-auto text-stone-200 font-light">
              L&apos;étroite bande d&apos;Assinie ceinturée entre lagune douce et ressac atlantique.
            </p>
          </div>
        </div>

        {/* Palier 2 : Façade Architecturale 15m */}
        <div
          ref={zoomLayer2Ref}
          className="absolute inset-0 flex flex-col items-center justify-center will-change-transform opacity-0"
        >
          <div className="absolute inset-0">
            <Image
              src="/images/cinematic/arch-facade.jpg"
              alt="Architecture du Pavillon d'Akoula"
              fill
              sizes="100vw"
              className="object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#161311]/85 via-transparent to-[#161311]/40" />
          </div>

          <div className="relative z-10 text-center px-6 pointer-events-none">
            <h2
              ref={zoomTitle2Ref}
              className="text-5xl sm:text-7xl md:text-9xl font-normal font-italiana tracking-wide mb-4 will-change-transform text-[#FAF7F2]"
            >
              L&apos;Architecture
            </h2>
            <p className="text-sm md:text-base max-w-lg mx-auto text-stone-200 font-light">
              Toitures de chaume en porte-à-faux, teck noble et bassins miroir.
            </p>
          </div>
        </div>

        {/* Palier 3 : Matière & Artisanat Macro 10cm */}
        <div
          ref={zoomLayer3Ref}
          className="absolute inset-0 flex flex-col items-center justify-center will-change-transform opacity-0"
        >
          <div className="absolute inset-0">
            <Image
              src="/images/cinematic/macro-craft.jpg"
              alt="Détail du bois et des textiles"
              fill
              sizes="100vw"
              className="object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#161311]/85 via-transparent to-[#161311]/40" />
          </div>

          <div className="relative z-10 text-center px-6 pointer-events-none">
            <h2
              ref={zoomTitle3Ref}
              className="text-5xl sm:text-7xl md:text-9xl font-normal font-italiana tracking-wide mb-6 will-change-transform text-[#FAF7F2]"
            >
              L&apos;Âme de la Matière
            </h2>
            <div className="flex flex-wrap justify-center items-center gap-4 md:gap-8 text-xs uppercase tracking-[0.25em] font-syne text-[#ECC36F] font-semibold">
              <span className="flex items-center gap-1.5">
                <PalmTreeIcon className="w-3.5 h-3.5 text-[#ECC36F]" />
                Teck Brut Fumé
              </span>
              <span className="text-stone-600">·</span>
              <span>Lin Tissé Main</span>
              <span className="text-stone-600">·</span>
              <span>Laiton Martelé</span>
            </div>
          </div>
        </div>

        {/* Palier 4 : Révélation d'Iris Organique */}
        <div
          ref={irisContentRef}
          className="absolute inset-0 flex flex-col items-center justify-center will-change-transform opacity-0 z-20"
          style={{ clipPath: "circle(0% at 50% 50%)" }}
        >
          <div className="absolute inset-0">
            <Image
              src="/images/cinematic/portal-twilight.jpg"
              alt="Akoula crépuscule sur la lagune"
              fill
              sizes="100vw"
              className="object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#F8F4EE] via-transparent to-[#1C1714]/60" />
          </div>

          <div className="relative z-10 text-center px-8 max-w-4xl">
            <PalmSeal size={64} className="text-[#ECC36F] mx-auto mb-4" />
            <span className="text-xs uppercase tracking-[0.35em] text-[#ECC36F] font-syne font-semibold block mb-3">
              Acte VI · L&apos;Épilogue
            </span>
            <h2 className="text-4xl sm:text-6xl md:text-8xl font-normal font-italiana text-center leading-[1.05] tracking-tight text-[#FAF7F2] drop-shadow-2xl">
              Prendre le temps
              <br />
              <span className="italic text-[#ECC36F]">d&apos;habiter l&apos;instant</span>.
            </h2>
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════════════════════════
          ACTE VI — L'ÉPILOGUE : RALENTI MAJESTUEUX & HORIZON SOLAIRE
          (Respiration étirée, invitations royales et sceau de palmiers)
      ═══════════════════════════════════════════════════════ */}
      <section
        ref={finaleRef}
        className="relative min-h-[120vh] py-32 px-8 flex flex-col items-center justify-center overflow-hidden bg-gradient-to-b from-[#F8F4EE] via-[#EFE8DC] to-[#F8F4EE] text-[#1C1714]"
      >
        <div className="max-w-4xl mx-auto text-center flex flex-col items-center">
          <PalmSeal size={84} className="text-terracotta-deep mb-8" />

          <h2
            ref={finaleTitleRef}
            className="text-4xl sm:text-6xl md:text-7xl lg:text-8xl font-normal font-italiana text-center leading-tight mb-8 text-[#1C1714]"
          >
            Le luxe souverain
            <br />
            <span className="italic text-terracotta-deep">du temps retrouvé</span>.
          </h2>

          <p
            ref={finaleTextRef}
            className="text-base md:text-lg max-w-xl text-center text-[#5F554E] font-light leading-relaxed mb-14"
          >
            L&apos;expérience Akoula commence dès que le moteur de la pirogue s&apos;éteint
            au ponton et que le murmure du vent dans les palmes d&apos;Assinie vous enveloppe.
          </p>

          {/* Boutons d'orfèvrerie solaires */}
          <div
            ref={finaleCtaRef}
            className="flex flex-col sm:flex-row items-center gap-6"
          >
            <Link
              href="/reservation"
              className="inline-flex items-center gap-3.5 px-10 py-5 bg-terracotta-deep text-white text-xs uppercase tracking-[0.25em] font-syne font-semibold hover:bg-cocoa transition-all duration-500 shadow-xl group"
            >
              <PalmTreeIcon className="w-4 h-4 text-white group-hover:rotate-12 transition-transform" />
              <span>Réserver Votre Séjour</span>
              <ArrowUpRight className="w-4 h-4" />
            </Link>

            <Link
              href="/evenements"
              className="inline-flex items-center gap-2.5 px-8 py-5 border border-terracotta-deep text-terracotta-deep text-xs uppercase tracking-[0.2em] font-syne font-semibold hover:bg-terracotta-deep hover:text-white transition-all duration-500"
            >
              <span>Privatisation &amp; Événements</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>

        {/* Signature Finale de l'Atelier */}
        <div className="mt-32 text-center border-t border-[#D8CEBE] pt-8 w-full max-w-xl">
          <div className="flex justify-center items-center gap-2 text-terracotta-deep mb-2">
            <PalmTreeIcon className="w-4 h-4 text-terracotta-deep" />
            <span className="text-[11px] tracking-[0.35em] uppercase font-syne font-semibold">
              La Maison d&apos;Akoula · Palace d&apos;Assinie-Mafia
            </span>
            <PalmTreeIcon className="w-4 h-4 text-terracotta-deep scale-x-[-1]" />
          </div>
          <span className="text-[11px] tracking-[0.2em] uppercase text-[#7A6C62] font-mono">
            Atelier Cinématique Solaire · Direction Artistique Haute Couture
          </span>
        </div>
      </section>
    </div>
  );
}
