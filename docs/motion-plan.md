# Plan de Mouvement & Effets : La Maison d'Akoula (v2 Vitrine Premium)

Ce document formalise l'inventaire des 9 recettes de mouvement intégrées au site, conforme à la Règle 40 (Vitrine Premium) et à la Règle 45 (Tendances 2026), avec ancrage mesuré dans les sites d'inspiration (`thedrake.ca` et `scorpios.com`).

---

## 1. Tableau d'inventaire des recettes

| Effet observé | Source (Inspiration / Règle) | Recette | Emplacement dans le site | Repli mobile & reduced-motion |
|---|---|---|---|---|
| **Hero animé cinématographique** : Parallaxe multicouche de profondeur + timeline d'entrée coordonnée | Règle 40 (#1) & Règle 45 (#3, style Firewatch/Cyprus & Sand) | Timeline GSAP au montage : révélation en cascade du monogramme, du titre en typographie Fraunces, du sous-titre et des CTA, avec décalage de vitesse de défilement (parallaxe) sur le visuel de fond | Hero d'accueil (`/`) et sections d'ouverture des pages intérieures | Opacité 1 directe, suppression des décalages `translateY`, image de fond préchargée en priorité avec poster statique |
| **Révélation de texte liée au scroll** : Scrub mot par mot sur passage éditorial | Règle 40 (#2) & Règle 45 (#2, masques scrub progressifs) | Découpage du paragraphe en tokens `span.word-wrap` ; ScrollTrigger avec `scrub: 0.8` faisant passer chaque mot de `opacity: 0.15, y: 15px` à `opacity: 1, y: 0px` au fil de la lecture | Section Akwaba & Manifeste du luxe (`/`), Histoire et Art de Vivre (`/le-groupe`) | Texte complet affiché à opacité 100% sans découpage interactif ni scrub sous `prefers-reduced-motion` |
| **Section épinglée (pinning) & Parallaxe de cartes** : Défilement différentiel avec conteneur fixé | `scorpios.com` [MESURÉ] (`div.cardWrapper.last` pin: true scrub: 1 et `div.image.image--parallax` scrub: true) | ScrollTrigger avec `pin: true` et `scrub: 1` sur la vitrine des pavillons : la colonne de gauche reste épinglée pendant que les cartes et photos glissent en décalé avec parallaxe vertical de 80px | Vitrine Pavillons d'exception sur `/` et sélection signature sur `/pavillons` | Disposition normale en grille/flex verticale sans épinglage sur mobile (`< 768px`) et sous `prefers-reduced-motion` |
| **Transition de page cinématographique** : Rideau de scène fluide lors des changements de route | `thedrake.ca` [MESURÉ] (Section 7, transition 100-600ms avec calque et classes d'état de transition) & Règle 40 (#4) | Écouteur de route Next.js (App Router `usePathname`) déclenchant un voile satiné aux teintes terre cuite et sable fin (`#C46849` / `#F4EFEA`) avec easing `power2.inOut` (450ms) | Global (`src/components/layout/PageTransition.tsx`) | Désactivation totale du rideau sous `prefers-reduced-motion` (changement de page instantané natif) |
| **Moment WebGL / Three.js sobre** : Ondulations lagunaires interactives et réfraction de lumière | Règle 40 (#5) | Canvas 3D Three.js avec shader d'eau lagunaire réagissant doucement aux mouvements du pointeur (surface plane avec ondelettes sinusoïdales, reflet doré solaire). Chargement différé via `dynamic(() => import(...), { ssr: false })` | Section immersion lagunaire sur `/` et arrière-plan immersif du Beach Club | Poster statique haute définition (`hero-lagune.jpg`), aucun calcul GPU mobile (`pointer: coarse`) ou en mode réduction de mouvement |
| **Révélation de cartes avec décalage (stagger) & clip-path** : Élévation et ouverture de masque | `thedrake.ca` [MESURÉ] (`li.c-listing-properties_item` transform matrix Y 40 -> 0 + `div.c-push-large` clipPath) | ScrollTrigger déclenchant une timeline échelonnée (`stagger: 0.12s`) avec translation verticale `y: 40 -> 0`, montée d'opacité et ouverture douce du masque `clip-path: inset(0% round 8px)` | Grilles d'expériences, cartes de restaurants et sélection d'espaces réceptifs | Cartes affichées sans masque restrictif ni décalage temporel |
| **Boutons CTA magnétiques** : Attraction douce vers le pointeur | Règle 40 (#7) & Règle 45 (#10) | Interpolation fluide `quickTo` sur `x` et `y` (force d'attraction 0.35, zone d'action 60px) avec retour élastique amorti lors de la sortie | Boutons d'action principaux ("Réserver un Pavillon", "Contacter la Conciergerie") | Actif uniquement sous `@media (pointer: fine)`. Strictement désactivé sur écran tactile |
| **Marquee éditorial géant synchronisé au scroll** : Bandeau typographique démesuré à vitesse variable | Règle 40 (#9) & Règle 45 (#9) | Bandeau typographique défilant « LA MAISON D'AKOULA · LE PALACE D'ASSINIE-MAFIA · LAGUNE & OCÉAN » dont la translation horizontale s'accélère lors du défilement actif grâce au `velocity` de ScrollTrigger | Séparation éditoriale sur `/` et bandeau de prestige sur `/le-groupe` | Défilement CSS doux à vitesse constante, arrêt sous `prefers-reduced-motion` |
| **Compteurs numériques animés (Stats Prestige)** : Incrémentation fluide lors de l'apparition | Règle 40 (#11) | Tween GSAP incrémentant la valeur numérique des compteurs (4 Pavillons, 5 Étoiles, 500 Invités, 47k Abonnés) sur 1.4s avec easing `power2.out` dès que la section entre dans le viewport | Rangée de statistiques de prestige (`StatRow`) sur `/` et `/le-groupe` | Affichage immédiat des valeurs chiffrées finales |

---

## 2. Synchronisation Lenis + ScrollTrigger

L'intégration respecte scrupuleusement le protocole officiel de Lenis (v1.3+) :

```typescript
import Lenis from 'lenis';
import 'lenis/dist/lenis.css';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const lenis = new Lenis({
  autoRaf: false,
  duration: 1.2,
  easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
  smoothWheel: true,
  touchMultiplier: 1.5,
});

lenis.on('scroll', ScrollTrigger.update);

gsap.ticker.add((time) => {
  lenis.raf(time * 1000);
});

gsap.ticker.lagSmoothing(0);
```

Au démontage du composant racine, `lenis.destroy()` et `gsap.ticker.remove(...)` sont appelés.

---

## 3. Gardes techniques & Accessibilité

- `prefers-reduced-motion: reduce` : vérifié systématiquement via `window.matchMedia('(prefers-reduced-motion: reduce)')` dans chaque hook et composant d'effet.
- `pointer: fine` : vérifié pour tous les comportements de curseur ou boutons magnétiques.
- Propriétés animées : strictement limitées aux propriétés accélérées matériellement (`transform`, `opacity`, `clip-path`, `filter`).
- Aucune fuite mémoire : chaque animation est bornée dans un `gsap.context()` nettoyé dans le `return () => ctx.revert()`.
