# Statut du Projet : La Maison d'Akoula

> **Type de projet : vitrine premium**  
> **Dernière mise à jour** : 1er octobre 2026  
> **Direction artistique** : Solaire Lagunaire (Palace d'Assinie-Mafia)  
> **Validation propriétaire** : Palette de luxe 2026 (Sable, Terracotta, Azur, Cyprus, Mocha, Gold), effets signatures (Text-Mask Zoom, Sticky Stacking, Profondeur Typographique, Sceau Rotatif).

---

## 1. Direction Artistique Retenue

- **Typographie** : Fraunces (titres à fort contraste d'échelle, accents italiques d'auteur) + Manrope (sans aérée, lisibilité maximale) via `next/font/google`.
- **Palette** : 
  - Dominante (60%) : Sable clair `#F4EFEA` & Ivoire `#FBF8F4`
  - Secondaire (30%) : Terracotta `#C46849` & Nuances chaudes
  - Accent & Profondeur (10%) : Azur `#2C5D63`, Cyprus `#004741`, Mocha `#2E211B`, Gold `#EACB6E`
- **Matière** : Grain tactile discret anti-IA (`.bg-noise` via `feTurbulence` SVG statique) conférant un aspect papier d'artisanat de luxe.

---

## 2. Effets Livrés (Preuves & Mesures)

| Effet | Recette | Fichier | Route | Comportement & Repli |
|---|---|---|---|---|
| **Hero animé** | Règle 40 #1 | `sections/Hero.tsx` | `/` | Timeline GSAP d'entrée (`rotateX`, cascade des mots du titre) + parallaxe fond `yPercent: 20` scrubé. Repli reduced-motion : affichage immédiat. |
| **Parallaxe d'ouverture** | Règle 40 | `sections/ExperienceHero.tsx` | Expériences | Parallaxe cinématique du visuel de fond au défilement. |
| **Révélation de texte au scroll** | Règle 40 #2 | `ui/TextReveal.tsx` | `/` (Akwaba) | Découpage en mots avec ScrollTrigger scrub. Repli : texte plein directement visible. |
| **Section épinglée (Zoom-Through)** | Règle 40 #3 & Moment Signature | `sections/TextMaskZoom.tsx` | `/` | `pin: true` sur conteneur React sécurisé + zoom `scale: 1 -> 4.8` à travers le mot "ASSINIE" révélant la lagune. |
| **Profondeur typographique multicouche** | Règle 40 | `sections/LagoonDepthSection.tsx` | `/` | Mot monumental "PALACE" (22vw) en parallaxe lent (-25%) opposé à la carte architecturale (+12%). |
| **Sceau rotatif SVG** | Règle 40 #5 (Identité) | `ui/RotatingSeal.tsx` | `/` | Sceau vectoriel d'authenticité animé en rotation continue (24s). Coupé sous `prefers-reduced-motion`. |
| **Révélation clip-path** | Règle 40 #10 | `sections/Akwaba.tsx` | `/` | Découpe `clip-path: inset()` progressive au scroll. |
| **Transition de page** | Règle 40 #4 | `layout/PageTransition.tsx` | Global | Rideau de transition GSAP aux teintes terracotta et azur au changement de route. |
| **Moment Three.js Lagunaire** | Règle 40 #5 | `ui/LagoonCanvas.tsx`, `ui/LagoonWater.tsx` | Hero `/` | Shader d'eau WebGL interactif haute fidélité. **Chargé à la demande** (`next/dynamic` ssr:false) uniquement sous `pointer: fine` et dans le viewport. Aucun chunk Three sur mobile ou reduced-motion. |
| **Cartes empilées collantes (Sticky Stacking)** | Règle 40 #6 | `sections/StickyPavillons.tsx` | `/` | Cartes pavillons en `sticky` avec mise à l'échelle douce (`scale: 0.94`) au recouvrement. Tarifs estimés sourcés du brief (150k - 400k FCFA). |
| **Bouton magnétique** | Règle 40 #7 | `ui/MagneticButton.tsx` | Boutons d'action | Attraction fluide vers le curseur (`quickTo`). Uniquement sous `pointer: fine`. |
| **Marquee géant scrubé** | Règle 40 #9 | `ui/MarqueeScrub.tsx` | `/` | Translation horizontale cadencée sur la vitesse de scroll. |
| **Compteurs de prestige animés** | Règle 40 #11 | `ui/StatRow.tsx` | `/`, `/evenements` | Incrémentation GSAP au franchissement du seuil de vue. |
| **Révélation caviardée (Redacted)** | Règle 40 | `ui/RedactedReveal.tsx` | Réutilisable | Voile rétractable dévoilant le texte au scroll. |

---

## 3. Gardes Techniques & Robustesse

- **Navigation Client Sécurisée** : `TextMaskZoom` est enveloppé dans un conteneur React stable évitant toute collision DOM avec le `.pin-spacer` de GSAP (`removeChild` éliminé).
- **Performance & Lazy Loading** : Three.js est strictement exclu du bundle initial (0 chunk Three chargé sur mobile ou hors écran).
- **Accessibilité (A11y)** : `prefers-reduced-motion` désactive systématiquement les scrubs et les animations CSS continues (`spin-slow`). Indicateurs `:focus-visible` natifs sur tous les contrôles interactifs.
- **Port et Serveur** : Port fixé sur `3005` (conforme à `~/dev/PORTS.md`).
- **Audit de conformité** : `pnpm lint` 0 erreur, `pnpm test` 100% vert, `pnpm build` 14/14 routes compilées.
