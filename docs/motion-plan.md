# Plan de mouvement & effets : La Maison d'Akoula (vitrine premium)

Inventaire des recettes **réellement présentes dans le code** (Règle 40, Règle 45), vérifié par audit le 2026-10-01
(mesures `getComputedStyle` sur 11 paliers de défilement, voir `PROJECT_STATUS.md`). Ce plan remplace la version
initiale qui annonçait des effets absents (pin des pavillons, cartes à stagger + clip-path, bouton « Conciergerie »,
Three.js sur le Beach Club, marquee sur `/le-groupe`).

Ancrage §3 de la règle 40 : les fichiers `<prefix>_EFFETS.md` des sites d'inspiration n'ont pas été retrouvés lors de
l'audit ; les sources `thedrake.ca` / `scorpios.com` citées dans la première version sont donc **non vérifiées** et
ne sont plus affirmées ici.

## 1. Recettes livrées

| Effet | Recette | Composant | Emplacement | Repli mobile & reduced-motion |
|---|---|---|---|---|
| Hero animé (règle 40 #1) | Timeline GSAP d'entrée (eyebrow, mots du titre en cascade `rotateX`, CTA) + parallaxe du fond `yPercent: 20` en scrub | `sections/Hero.tsx` | `/` | reduced : aucun effet, contenu visible ; image `priority` |
| Parallaxe d'ouverture | Parallaxe du visuel de fond | `sections/ExperienceHero.tsx` | `/restaurant`, `/beach-club`, `/brunch`, `/evenements` | reduced : aucun effet |
| Révélation de texte au scroll (règle 40 #2) | Découpage en mots `.reveal-word`, `opacity .15 -> 1`, `y 12px -> 0`, ScrollTrigger scrub ; texte brut dans le DOM | `ui/TextReveal.tsx` | `/` (section Akwaba, 2 paragraphes) | reduced : texte plein, sans scrub |
| Section épinglée (règle 40 #3) | `pin: true` + zoom-through du mot « ASSINIE » (`scale 1 -> 4,8`) révélant la photo, scrub 1. Le composant est enveloppé d'un `<div>` React : GSAP place son `.pin-spacer` dedans (sinon `removeChild` en navigation) | `sections/TextMaskZoom.tsx` | `/` | reduced : section statique ; sur mobile le pin reste actif |
| Parallaxe 2 couches | Texte « PALACE » et photo en sens opposés (±77 px), rotation du sceau au scroll | `sections/LagoonDepthSection.tsx`, `ui/RotatingSeal.tsx` | `/` | reduced : aucun mouvement ; le spin CSS du sceau est coupé par `@media (prefers-reduced-motion)` |
| Révélation par clip-path (#10) | `clip-path: inset(12% 8% round 4px) -> inset(0%)` + zoom image, scrub | `sections/Akwaba.tsx` | `/` | reduced : image pleine |
| Transition de page (règle 40 #4) | Rideau GSAP dégradé terracotta -> azur, 0,35 s aller + 0,45 s retour, déclenché par `usePathname`. **Limite connue** : joué après le changement de route (la nouvelle page est visible ~170 ms avant d'être couverte) | `layout/PageTransition.tsx` | Global | reduced : rideau désactivé |
| Moment Three.js (règle 40 #5) | Shader d'eau lagunaire interactif, chargé par `next/dynamic` `ssr: false` **uniquement** si pointeur fin + mouvement autorisé + WebGL ; rendu suspendu hors écran | `ui/LagoonCanvas.tsx`, `ui/LagoonWater.tsx` | Hero `/` (pas d'autre page) | Mobile (`pointer: coarse`), reduced, sans WebGL : aucun chunk Three chargé, photo du hero seule |
| Cartes empilées collantes (#6) | `position: sticky` + `scale 1 -> .94` quand la carte suivante recouvre (plus de fondu d'opacité) | `sections/StickyPavillons.tsx` | `/` | reduced : cartes statiques |
| Bouton magnétique (#7) | `quickTo`/tween `x`,`y` vers le pointeur, retour `elastic.out` ; zone = l'élément lui-même | `ui/MagneticButton.tsx` | CTA du hero, header, cartes, bandeau CTA, section lagune | `pointer: fine` uniquement ; absent en tactile et reduced |
| Marquee géant (#9) | Translation horizontale liée au scroll (vitesse) | `ui/MarqueeScrub.tsx` | `/` seulement | reduced : arrêt |
| Compteurs de prestige (#11) | Incrément 1,6 s `power2.out` à l'entrée dans le viewport : « 5 Étoiles », « 4 Maisons », « 500 Invités », « +47k Abonnés » (chiffres du brief) | `ui/StatRow.tsx` | `/`, `/evenements` | reduced : valeurs finales |
| Révélations génériques | Fondu + montée (`Reveal`). **Non comptée comme recette** (règle d'exclusion) | `ui/Reveal.tsx` | `/`, cartes | reduced : visible |

## 2. Recettes non livrées

| Recette | Pourquoi |
|---|---|
| #8 Distorsion d'image au survol | Non livrée en v2 ; hors périmètre de cet audit (aucune recette obligatoire manquante) |
| #12 Défilement horizontal épinglé | Idem |
| #13 Préchargeur | Idem |
| #14 Fond vidéo avec poster | Aucune vidéo fournie par le client |
| #15 Micro-interactions de cartes | Survol CSS seulement (`hover:`), non mesuré |

## 3. Synchronisation Lenis + ScrollTrigger (`layout/SmoothScroll.tsx`)

`new Lenis({ autoRaf: false, ... })`, `lenis.on('scroll', ScrollTrigger.update)`, `gsap.ticker.add((t) => lenis.raf(t * 1000))`,
`gsap.ticker.lagSmoothing(0)` ; au démontage `ticker.remove` + `lenis.destroy()`. `touchMultiplier: 1.2`.
Lenis n'est pas initialisé sous `prefers-reduced-motion` (lecture unique au montage, pas d'écoute de changement).

## 4. Gardes techniques

- `prefers-reduced-motion` : `matchMedia` en tête de chaque effet GSAP, plus `@media (prefers-reduced-motion: reduce)` pour le spin CSS du sceau et `motion-reduce:animate-none` pour la pulsation. Évalué une fois au montage.
- Propriétés animées : `transform`, `opacity`, `clip-path` uniquement.
- Nettoyage : `gsap.context()` + `ctx.revert()` dans chaque composant ; Three : `cancelAnimationFrame`, `dispose`, `IntersectionObserver.disconnect`.
- Écarts connus avec la règle 40 §6 : `elastic.out` du bouton magnétique (rebond léger), hero visible avant l'entrée GSAP (flash au chargement).
