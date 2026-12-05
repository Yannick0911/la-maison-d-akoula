# La Maison d'Akoula | 5-Star Eco-Artistic Palace Digital Experience

**Live Demo:** [https://maison-akoula-poc.vercel.app](https://maison-akoula-poc.vercel.app)


![TypeScript](https://img.shields.io/badge/TypeScript-Strict-3178C6?style=flat-square&logo=typescript&logoColor=white)
![Motion](https://img.shields.io/badge/Motion-GSAP_+_Lenis-88CE02?style=flat-square&logo=greensock&logoColor=black)
![QA](https://img.shields.io/badge/Verification-35/35_automated_tests_·_LCP_0.65s-2ea44f?style=flat-square)
![Type](https://img.shields.io/badge/Showcase-Creative_Engineering_Concept-111111?style=flat-square)

> **Creative Engineering Concept / Unsolicited Redesign** | Independent technical proof-of-concept created to demonstrate high-craft frontend engineering, motion design, and conversion-focused architecture for **Luxury Eco-Artistic Resort & Palace (Assinie-Mafia, Côte d'Ivoire)**. Not officially affiliated with the brand.

---

## Overview

Solar luxury hospitality flagship engineered for sub-second Largest Contentful Paint (LCP 0.65s), featuring an editorial suite showcase, dedicated `/lab` horizontal cinematic gallery, and structured WhatsApp concierge booking.

---

## Architecture

```mermaid
flowchart LR
    USER["Desktop & Mobile Visitor"] --> UI["Next.js / Astro / React UI<br/>(Strict TS · Tailwind · Zero-Emoji SVG)"]
    UI --> MOTION["Motion & 3D Layer<br/>(GSAP ScrollTrigger · Lenis · Three.js / WebGL)"]
    UI --> CONV["Conversion Layer<br/>(Interactive Catalog · WhatsApp / Booking Flow)"]
    QA["Automated QA & Security<br/>(Vitest · Playwright · Gitleaks)"] -.-> UI
```

---

## Tech Stack

- **Core Stack**: Next.js (App Router), React 19, TypeScript, Tailwind CSS v4, GSAP, Lenis, Three.js, Lucide Icons
- **Engineering Discipline**: Strict TypeScript, zero native Unicode emojis in UI (custom SVGs / Lucide icons), automated QA, and `gitleaks` pre-commit verification.

---

## Development Timeline & Metrics

| Metric | Value |
|---|---|
| **Development Window** | Sep 2026 – Dec 2026 |
| **Active Build Days** | 7 active days |
| **Commit History** | 43 commits |
| **Verification** | 35/35 automated tests · LCP 0.65s |
| **Role** | Solo Creative Developer & Design Engineer |

---

## Local Setup

```bash
pnpm install   # or npm install
pnpm dev  # or npm run dev
```

---

## Author

Built by **Yannick Sica** | Full-Stack Engineer, Creative Developer & AI-Native Solo Builder (Abidjan, Côte d'Ivoire).
