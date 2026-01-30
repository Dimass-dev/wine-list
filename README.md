# Maison de Terroir — Interactive 3D Editorial Wine List

> **Live Demo:** `[Add Live Demo URL here]`  
> **Preview Video / GIF (15–30s):** `[Add 15–30s walkthrough video or GIF here]`

An interactive 3D editorial showcase and product storytelling template designed for **luxury hospitality, wineries, direct-to-consumer (DTC) beverage brands, and boutique e-commerce**. Built with React, Three.js (`@react-three/fiber`), GSAP `ScrollTrigger`, Lenis, and Framer Motion, it pairs a scroll-choreographed 3D bottle hero with Old World editorial typography and an interactive sommelier tasting drawer.

---

## Business Value & Client Outcomes

- **Elevated Brand Perception & Time on Page** — Replaces static PDF menus and flat product pages with a tactile, magazine-grade 3D scroll experience that reinforces luxury positioning.
- **Adaptable to Any Bottle or Packaging SKU** — Swap a single `.glb` asset and the structured JSON/TypeScript catalog (`src/data/wines.ts`) to rebrand for wine estates, craft spirits, olive oils, perfumes, or flagship DTC launches.
- **Sub-Second 3D Load & Zero External CDN Dependencies** — The production `.glb` asset is optimized to **424 KB** (down 89% from 4.0 MB) with crisp 1024px label detail, procedural studio HDRI lighting (`Lightformer`), and zero external texture or HDRI network fetches.
- **Smooth 60 FPS Scroll Choreography** — Camera, lighting, and bottle transforms are driven by a mutable ref synced to Lenis and GSAP `ScrollTrigger`, avoiding React re-renders during scroll.
- **Built-In Conversion Path** — Every catalog card opens an animated tasting drawer with aroma profiles, palate structure meters, food pairings, and a direct table/bottle reservation flow.

---

## Experience Architecture

1. **Hero Showcase (`HeroSection.tsx`)** — Monumental editorial typography (`Cormorant Garamond` + `Manrope`) framing a centered 3D Bordeaux bottle with scroll-driven parallax.
2. **Pinned Terroir Story (`TerroirSection.tsx`)** — A `ScrollTrigger`-pinned narrative exploring four classic European regions (*Bordeaux · Pauillac*, *Bourgogne · Côte d’Or*, *Alsace · Riquewihr*, *Champagne · Côte des Blancs*) while the 3D bottle rotates and tilts through each chapter.
3. **Horizontal Wine Atlas (`CatalogSection.tsx`)** — Pinned horizontal scroll gallery progressing from **White → Rosé → Red**, synchronized with ambient page-tint shifts and 3D rim-light color transitions.
4. **Interactive Tasting Sheet (`TastingDrawer.tsx`)** — Slide-over drawer powered by Framer Motion (`AnimatePresence`) displaying sommelier notes, serving temperature, decanting guidance, ABV, aromatic bouquet tags, animated palate structure bars, and gastronomic pairings.
5. **Sommelier Concierge & Reservation (`FooterSection.tsx`)** — Interactive table reservation form, cellar details, smooth return-to-top navigation, Concept Demo notice, and CC0 asset attribution.

---

## Tech Stack

- **Core**: Vite 6, React 18, TypeScript 5.6, Tailwind CSS 4
- **3D & WebGL**: `three`, `@react-three/fiber`, `@react-three/drei` (`Environment` + `Lightformer`, `ContactShadows`, `useGLTF`)
- **Motion & Scroll**: `gsap` (`ScrollTrigger`), `lenis`, `framer-motion`
- **Icons**: `lucide-react`

---

## Concept Demo Disclaimer & 3D Asset Attribution

- **Concept Demo Notice**: *Maison de Terroir* is a non-commercial portfolio concept created to demonstrate interactive 3D editorial web experiences. Brand names, cellar details, and reservation submissions are illustrative only.
- **3D Asset**: `"Wine Bottles 01"` by Poly Haven (CC0) — [https://polyhaven.com/a/wine_bottles_01](https://polyhaven.com/a/wine_bottles_01)
- **License**: [CC0 1.0 Universal (Public Domain)](https://polyhaven.com/license)
- **Optimization**: Isolated the `wine_bottles_01_bordeaux` node, deduplicated textures, and re-encoded PBR maps to reduce `public/models/wine-bottle.glb` from `4,008,084` bytes to `433,808` bytes (`423.6 KB`, **89.2% reduction**) while preserving full 1024×1024 label fidelity and `KHR_materials_transmission` glass shading.

---

## Running Locally

```bash
npm install
npm run dev
```

Type-check and build for production:

```bash
npx tsc --noEmit
npm run build
npm run preview
```
