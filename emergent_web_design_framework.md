# The Emergent Web Architecture Standard (Master Knowledge Base)

This document establishes the official design system, technical stack, animation physics, and mobile-first engineering standards for building **Emergent-tier ultra-premium websites**.

---

## 🏛️ 1. Design Philosophy & Aesthetic Blueprint

Emergent-style websites combine **dark luxury minimalism**, **editorial typography**, **layered depth**, and **high-conversion utility**.

### 🎨 Color Hierarchy (Obsidian & High-Contrast Accents)
* **Background Deepest**: `#0A0A0A` (Deepest Obsidian)
* **Surface / Tickers**: `#111111` (Elevated Charcoal)
* **Card Base**: `#141414` (Surface Glass)
* **Card Hover**: `#1C1C1C`
* **Subtle Borders**: `#222222` / Medium Borders: `#333333`
* **Brand Accents**:
  * **Neon Red**: `#FF3B30` / Hover: `#FF5247` (Glow: `rgba(255, 59, 48, 0.22)`)
  * **Editorial Gold**: `#F59E0B` (Ratings, Highlights, Currency)
  * **WhatsApp Green**: `#25D366` (High-converting direct contact)

### 🔤 Typography Trio Standard
* **Display Headline**: `'Anton', sans-serif` (Bold, uppercase, punchy, tracking: `0.01em-0.02em`)
* **Subheads & Section Cards**: `'Bebas Neue', sans-serif` (Condensed, powerful, uppercase)
* **Body Copy**: `'Manrope', -apple-system, sans-serif` (Ultra-clean legibility, line-height `1.5-1.6`)
* **Technical Tags & Metadata**: `'JetBrains Mono', monospace` (Badges, counters, coordinates, hours)

### 🌌 Layered Atmospheric Textures
* **Film Grain Overlay**: Fixed SVG noise (`feTurbulence fractalNoise`, `opacity: 0.035`, `pointer-events: none`).
* **Radial Mouse Spotlight**: Dynamic radial gradient following cursor on desktop (`500px`, `mix-blend-mode: screen`).

---

## ⚡ 2. Interaction Physics & Animation Matrix

| Feature | Desktop Specification | Mobile Specification (<768px) |
| :--- | :--- | :--- |
| **Scroll Engine** | Lenis smooth inertia (`duration: 1.2`, `smoothWheel: true`) | Native 120Hz touch inertia (`smoothTouch: false`) |
| **3D Card Tilt** | Mousemove 3D perspective (`perspective(1000px) rotateX() rotateY()`) | Flat subtle hover state for performance |
| **Interactive Slider** | Mouse drag before/after split comparison | Touch drag with passive event listeners (`{ passive: true }`) |
| **Staged Preloader** | 3.6s brand matrix countdown (`00%` to `100%`) | Same 3.6s preloader with responsive typography |
| **Marquee Tickers** | Hardware-accelerated CSS `transform: translateX(-50%)` (26s linear) | Same smooth infinite loop |
| **Lightbox Modals** | Click-to-enlarge high-res modal with blur backdrop | Tap-to-enlarge responsive lightbox modal |

---

## 📱 3. Mobile-First Viewport & Layout Engineering

### Strict Non-Overflow Rules:
```css
html, body {
  overflow-x: hidden !important;
  width: 100% !important;
  max-width: 100% !important;
  position: relative;
  word-break: normal;
  overflow-wrap: break-word;
}
```

### Fluid Headline Clamping:
* **Hero Headline**: `font-size: clamp(19px, 5vw, 48px); line-height: 1.1;`
* **Chapter Titles**: `font-size: clamp(19px, 4.5vw, 36px); line-height: 1.1;`
* **Price Numerals**: `font-size: 28px` (mobile) / `38px` (desktop)
* **Card Headers**: `font-size: 18px-20px`

### Screen-Safe Floating Actions:
```css
.floating-actions-container {
  position: fixed;
  bottom: 20px;
  right: 18px;
  z-index: 9999;
  display: flex;
  flex-direction: column;
  gap: 8px;
  align-items: flex-end;
}
```

---

## 🎯 4. Conversion-Focused Layout Structure

1. **Top Ticker**: Live operational status (`● 24/7 LIVE`, Google Rating, Address).
2. **Sticky Glass Navbar**: Brand logo, desktop anchors, theme toggle, mobile hamburger drawer.
3. **Hero Section (Center-aligned on mobile, 2-col on desktop)**:
   * Micro-badges: Rating, operational hours, verified reviews.
   * Cinematic headline with outline accent.
   * Multi-action CTAs (Claim Free Pass, View Memberships, Direct Call).
   * 4-stat metric strip (`4.9★`, `24/7 Access`, `99+ Reviews`, `100% Free Diet`).
   * 3D Live Arena Status Card.
4. **Infinite Marquee**: Scrolling disciplines and key offerings.
5. **About & Manifesto**: High-contrast imagery + animated metric counters.
6. **Disciplines & Services**: Category tab filters + high-resolution cards.
7. **Facility Gallery**: Lightbox click-to-preview photo grid.
8. **Measurable Transformations**: Interactive before/after drag comparison.
9. **Certified Coaches**: Coach credentials, bio, and direct booking buttons.
10. **Interactive Transformation Engine**: Real-time BMI, caloric maintenance, and macro calculator.
11. **4-Step Transformation Protocol**: Step-by-step onboarding roadmap.
12. **Transparent Memberships**: Duration toggle (Monthly / 3M / 6M / Annual) + Most Popular badge.
13. **Verified Social Proof**: Google review cards with 5★ ratings.
14. **Location & Non-Stop Access**: Address, direct phones, Google Maps directions, and 24/7 hours.
15. **Floating Actions**: Persistent one-tap Call and pre-filled WhatsApp lead buttons.

---

## 💻 5. Dual-Stack Delivery Standard

Always provide:
1. **Standalone Production Version**: Zero-dependency `index.html` + `styles.css` + `app.js` that opens instantly in any browser (`file:///...`).
2. **React 18 + Tailwind + Framer Motion Suite**: Modular component architecture with centralized data config (`src/data/content.js`) ready for enterprise hosting (Vercel/Netlify).
