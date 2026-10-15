# La Maison d'Akoula

Maquette de démonstration du site vitrine de La Maison d'Akoula, palace d'Assinie-Mafia (Côte d'Ivoire) : pavillons, restaurant, beach club, brunch, événements et réservation par WhatsApp. Contenus et visuels illustratifs.

## Stack
Next.js 16 (App Router), React 19, Tailwind CSS 4, GSAP + ScrollTrigger, Lenis, three (hero sur ordinateur uniquement), Vitest.

## Lancer en local
Node 22 et pnpm.

```sh
pnpm install
cp .env.example .env.local   # SITE_MODE=demo par défaut
pnpm dev                     # http://127.0.0.1:3005
pnpm test                    # tests unitaires
pnpm lint
```

`SITE_MODE=production` rend le site indexable et retire le signal de démonstration.

## Déploiement
Non déployé.

## Aperçu
`src/app/opengraph-image.jpg` (image de partage). État détaillé : `PROJECT_STATUS.md`.
