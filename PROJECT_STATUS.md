# PROJECT_STATUS.md — La Maison d'Akoula

## Statut Global du PoC : 100 % Prêt & Validé (2026-10-28)
- **Arbitrages validés** :
  - **STRATÉGIE LAB** : `main` intact (LCP 0.65s) ; carrousel horizontal de `/lab` rendu pixel-perfect à 390 px sans rognage ; lien sobre « L'Atelier / Lab » intégré au footer de la vitrine pour accès fluide lors des démos/pitchs vidéo.
  - **VISUELS HERO & CONTENUS** : Visuels actuels (stock hero et rendus IA/illustratifs) conservés tels quels pour le PoC client.
  - **TUNNEL WHATSAPP** : Moteur de réservation WhatsApp en 3 étapes intact et fonctionnel.
- **Tests & Typage** :
  - `pnpm tsc --noEmit` : 0 erreur.
  - `pnpm test` (Vitest) : 35/35 tests au vert (contact, réservation, devises, motion, capabilities, site mode).
  - Gitleaks : 0 secret détecté.

---

## Stack et décisions clés
- **Type de projet : vitrine premium** (règle 40 applicable).
- Next.js 16 (App Router, `--webpack`), React 19, Tailwind 4, GSAP + ScrollTrigger, Lenis, Three.js (hero desktop uniquement). Tests : Vitest + jsdom.
- **Maquette de démonstration** (PoC client) : `SITE_MODE=demo` par défaut (voir `.env.example`) → `robots.txt` Disallow, meta noindex, badge et mention « Maquette de démonstration. Contenus et visuels illustratifs. » (`components/layout/DemoNotice.tsx`). `SITE_MODE=production` lève les trois.
- **Direction artistique « solaire lagunaire »** : Fraunces + Manrope (`next/font`), palette de marque en jetons dans `src/app/globals.css` (sable, ivoire, terracotta, terracotta-deep pour le texte et les CTA, azur, cyprus, cocoa, gold, gold-deep). Grain SVG statique (`.bg-noise`).
- **Contact** : un seul helper `src/lib/contact.ts` (`waHref`, `telHref`, `mailtoHref`). Numéro et e-mail sourcés sur akoula.ci (+225 07 79 49 34 79, contact@akoula.ci).
- **Mouvement & 3D** : garde unique `src/lib/motion.ts` (+ bloc reduced-motion unique de `globals.css`) ; 3D : `src/lib/capabilities.ts` (bureau ≥ 900 px, pointeur fin, GPU matériel, mouvement autorisé).
- **Port de dev** : 3005 lié à `127.0.0.1` (`~/dev/PORTS.md`).

---

## État actuel & Couverture Fonctionnelle
- **11 pages vitrine + `/lab`** (Atelier cinématique expérimental).
- **Accès Démo `/lab`** : Lien discret « L'Atelier / Lab » ajouté dans le footer (liste Explorer et ligne copyright) pour basculer facilement vers l'expérience cinématique pendant un pitch ou enregistrement.
- **Correctif Mobile 390 px (`/lab`)** :
  - **Padding & dimensions** : passage du conteneur de piste à `px-4 sm:px-8 md:px-20` et `gap-8 sm:gap-14 md:gap-32` ; cartes calibrées à `w-[86vw] max-w-[350px] md:max-w-none` et `h-[78vh] md:h-[82vh]`.
  - **Positionnement cartouches** : ancrage mobile `left-3 right-3 md:left-auto md:right-2 w-auto md:w-[44%] -bottom-2 md:bottom-2` éliminant tout débordement hors écran.
  - **Neutralisation dérive excessive & tilt** : atténuation du drift vertical GSAP à 4–5 % sur mobile (au lieu de 24–28 %) et désactivation de la boucle RAF mouse-tilt sur viewport < 768 px pour préserver la fluidité GPU et éviter les conflits de transformation.
- **Réservation** : 3 étapes puis ouverture de WhatsApp avec la demande pré-remplie ; le site n'envoie rien lui-même et le mentionne clairement.
- **Partage & SEO** : `app/opengraph-image.jpg` 1200×630, `metadataBase` dynamique. Favicon et `icon.svg` dérivés du sceau royal.
- **Performance** : LCP mobile préservé à 0.65 s sur `main`. Aucune image > 470 Ko, toutes servies via `next/image`.

---

## Effets livrés
| Effet | Fichier | Route | Repli |
|---|---|---|---|
| Hero : entrée GSAP (cascade des mots) + parallaxe scrubée | `sections/Hero.tsx` | `/` | reduced-motion : affichage immédiat |
| Shader d'eau WebGL (moment signature) | `ui/LagoonCanvas.tsx` → `ui/LagoonWater.tsx` (import dynamique) | `/` | photo du hero seule sur mobile, < 900 px, pointeur grossier, GPU logiciel ou reduced-motion |
| Zoom-through dans le mot ASSINIE (moment signature, épinglé) | `sections/TextMaskZoom.tsx` | `/` | texte et fond statiques |
| Révélation de texte au scroll | `ui/TextReveal.tsx` | `/` | texte plein |
| Révélation clip-path | `sections/Akwaba.tsx` | `/` | image visible |
| Profondeur typographique « PALACE » | `sections/LagoonDepthSection.tsx` | `/` | statique |
| Cartes empilées collantes | `sections/StickyPavillons.tsx` | `/` | pile statique |
| Marquee scrubé, compteurs, révélation caviardée | `ui/MarqueeScrub.tsx`, `ui/StatRow.tsx`, `ui/RedactedReveal.tsx` | `/`, `/evenements` | statiques |
| Sceau rotatif | `ui/RotatingSeal.tsx` | `/` | immobile |
| Boutons magnétiques | `ui/MagneticButton.tsx` | CTA | `pointer: fine` uniquement |
| Rideau de transition de page | `layout/PageTransition.tsx` | global | coupé en reduced-motion |
| Atelier Cinématique : portail « O », lames guillotine, carrousel horizontal responsive 390 px, diptyque en contre-défilement, zoom matière, iris | `app/lab/page.tsx` | `/lab` | reduced-motion : aucune timeline, préchargeur immédiat, animations CSS neutralisées |

---

## Dernières sessions & Historique
- **2026-10-28 (Lead Frontend)** :
  - Correction du carrousel horizontal de `/lab` sur viewport mobile 390 px (suppression de tout rognage/clipping de carte et cartouche).
  - Ajout du lien sobre « L'Atelier / Lab » dans `Footer.tsx` pour navigation démo fluide.
  - Validation complète : `tsc --noEmit` 0 erreur, 35/35 tests Vitest passants, 0 secret gitleaks.
- **2026-10-15** : Passe correctrice PoC (audit `~/dev/_audits/poc-20261015/POC_akoula.md`, patrons P1-P9).
