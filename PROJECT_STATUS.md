# PROJECT_STATUS.md — La Maison d'Akoula

## Stack et décisions clés
- **Type de projet : vitrine premium** (règle 40 applicable).
- Next.js 16 (App Router, `--webpack`), React 19, Tailwind 4, GSAP + ScrollTrigger, Lenis, three (hero desktop uniquement). Tests : Vitest + jsdom.
- **Maquette de démonstration** (POC client) : `SITE_MODE=demo` par défaut (voir `.env.example`) → `robots.txt` Disallow, meta noindex, badge et ligne « Maquette de démonstration. Contenus et visuels illustratifs. » (`components/layout/DemoNotice.tsx`). `SITE_MODE=production` lève les trois.
- Direction artistique « solaire lagunaire » : Fraunces + Manrope (`next/font`), palette de marque en jetons dans `src/app/globals.css` (sable, ivoire, terracotta, terracotta-deep pour le texte et les CTA, azur, cyprus, cocoa, gold, gold-deep). Grain SVG statique (`.bg-noise`).
- Contact : un seul helper `src/lib/contact.ts` (`waHref`, `telHref`, `mailtoHref`). Numéro et e-mail sourcés sur akoula.ci (+225 07 79 49 34 79, contact@akoula.ci).
- Mouvement : garde unique `src/lib/motion.ts` (+ bloc reduced-motion unique de `globals.css`) ; 3D : `src/lib/capabilities.ts` (bureau ≥ 900 px, pointeur fin, GPU matériel, mouvement autorisé).
- Port de dev 3005 lié à 127.0.0.1 (`~/dev/PORTS.md`).

## État actuel
- 11 pages + `/lab` (atelier cinématique, hors navigation, noindex permanent via `app/lab/layout.tsx`, accessible par son URL).
- `tsc --noEmit` 0 erreur, `eslint` 0 erreur 0 avertissement, `vitest run` 35/35 (contact, message de réservation, mode du site, garde de mouvement, garde 3D, devises, validation de séjour). Build de production et mesures R5 : faits par l'orchestrateur, pas dans cette session.
- Réservation : 3 étapes puis ouverture de WhatsApp avec la demande pré-remplie ; le site n'envoie rien lui-même et le dit.
- Partage : `app/opengraph-image.jpg` 1200×630 (189 Ko), `metadataBase` = `NEXT_PUBLIC_SITE_URL` ou `http://localhost:3005`. Favicon et `icon.svg` dérivés du sceau.
- Images : aucune source au-dessus de 470 Ko ; toutes servies par `next/image` (y compris la texture du lettrage ASSINIE via `getImageProps`).
- Contenus illustratifs signalés : pavillons (noms, capacités, équipements : provisoire, mention sur `/pavillons`), surfaces et textes du lab, visuels (4 images IA `cinematic/*` avec leur segment C2PA, 16 de provenance inconnue, hero de stock).

### Effets livrés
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
| Atelier : portail « O », lames guillotine, déambulation horizontale, diptyque en contre-défilement, zoom matière, iris, ambiance sonore à la demande | `app/lab/page.tsx` | `/lab` | reduced-motion : aucune timeline, préchargeur immédiat, animations CSS infinies neutralisées |

### Effets envisagés et non livrés, et pourquoi
- **Jetons de mouvement (règle 40 §6)** : durées et courbes restent écrites dans chaque composant ; une refonte en jetons touche tous les effets et demande une validation visuelle (proposée dans le rendu correcteur).
- **Three.js sur mobile** : écarté (budget R5 « ne rame pas », zéro chunk WebGL à 390 px).
- **Rupture « slam » sur l'accueil (règle 40 §3)** : présente seulement dans le lab ; l'intégrer à l'accueil est une décision de direction artistique.
- **Continuité du lab avec le site** : le lab garde ses polices (Italiana, Syne) et ses teintes propres ; l'unification est une décision de direction artistique.
- **Carte interactive** : remplacée par un lien Google Maps (pas d'iframe ni de script tiers).

## En cours
- Rien (fin de la passe correctrice du 2026-10-15 ; vérification par l'orchestrateur à venir).

## Bloquant / en attente d'une décision utilisateur
- Le lab fait-il partie de ce qui est montré au client ? (aujourd'hui : hors navigation, noindex).
- Photos : récupérer celles d'akoula.ci / Instagram (droits) ou garder les visuels illustratifs ; le hero actuel est une photo de stock hors Assinie.
- Presse : fournir les références des articles Forbes Afrique / Afrique Magazine pour rétablir les noms (aujourd'hui formulation générique).

## Dernière session
2026-10-15 : passe correctrice POC (audit `~/dev/_audits/poc-20261015/POC_akoula.md`, patrons P1-P9) ; détail dans `git log` depuis `d9b91da` et `~/dev/_audits/poc-refonte-20261015/correcteurs/akoula.md`.
