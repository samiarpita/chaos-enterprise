# MudiMitra — Immersive UI & Animation Architecture Specification

> **Phase Scope:** Round 1 Static & Interactive Frontend Prototype (Zero backend, database, or live AI/ML code before **December 11, 2026 at 12:00 PM**, per Aethermind Rulebook Section 3.2 & 5.3).  
> **Visual Concept:** *"Living Mudi Dokan Glass-Stage"* — crisp, high-contrast glassmorphic foreground dashboards layered over subtly moving, blended grocery shop scenes where shoppers with bags move naturally in the background.

---

## 1. Visual Philosophy: How the "Living Background + Interactive Foreground" Works

Instead of a dead static admin panel, every page in MudiMitra feels **alive** through a disciplined **3-Layer Z-Index Stage**:

1. **Layer 0 — Ambient Living Background (`z-0`, `pointer-events-none`):**
   * Optimized looping grocery shop `<video>` (or blended shop-aisle imagery with shoppers carrying bags) running smoothly in the background.
   * **Blended Readability Mask:** A dual-layer overlay (`bg-slate-950/75` + directional gradient scrim + `mix-blend-soft-light`) keeps shoppers' motion visible and atmospheric without ever making foreground text hard to read.
   * **GSAP Ambient Motion:** Subtle slow Ken Burns zoom (`scale: 1.0 -> 1.08`) and gentle mouse/scroll parallax so even static blended imagery feels alive.

2. **Layer 1 — Interactive 3D & Particle Depth (`z-10`):**
   * Lightweight **Three.js / React Three Fiber** or **Spline** scenes and **Magic UI** ambient particles that tilt or react softly to cursor movement on hero, Risk Radar, and Stock Exchange views.

3. **Layer 2 — Glassmorphic Interactive Foreground (`z-20`):**
   * Translucent cards (`backdrop-blur-md`, subtle `border-white/10`), **Aceternity UI** spotlight/animated borders, **Motion** hover lifts, live mock number tickers, and responsive interactive flows driven by local TypeScript mock state (`src/data/mockStore.ts`).

---

## 2. Final Frontend Technology Stack & Strict Responsibilities

Using many animation libraries works brilliantly **only if each library owns a distinct job** and never fights over the same DOM property.

| Technology | Role in MudiMitra | Round 1 Status |
| :--- | :--- | :--- |
| **React + Vite + TypeScript** | Core SPA architecture, strict typing, fast HMR | **Required** |
| **Tailwind CSS (`@tailwindcss/vite`)** | Layout, glassmorphism, responsive breakpoints, dark/warm retail theme | **Required** |
| **GSAP + `@gsap/react` + ScrollTrigger** | Large timelines, scroll-triggered section/text reveals, background video/image parallax & zoom | **Required** |
| **Motion (`motion/react`)** | Component mount/unmount, hover/tap physics, modals, drawers, card layout transitions, route transitions | **Required** |
| **Three.js + R3F + Drei** | Mouse-following 3D objects, Risk Radar 3D orbital nodes, particle fields | **3D Interactive** |
| **Spline** | Visual 3D storefront / isometric grocery scene on Login & Stock Exchange | **3D Visual Scene** |
| **Lenis** | Smooth scroll momentum on Landing / Storytelling / Overview pages *(disabled inside dense tables & modals)* | **Recommended** |
| **Aceternity UI** | Spotlight cards, glowing animated borders, background beams/grids | **UI Effects** |
| **Magic UI** | Text shimmer, animated number tickers, border beams, subtle particle effects | **UI Effects** |
| **Recharts** | Animated demand forecast & loss-avoided area/bar charts | **Charts** |
| **Lucide React + React Hot Toast** | Clean crisp icons + live confirmation & transfer toast feedback | **UX Polish** |
| **React Router DOM** | Client-side navigation across all MudiMitra pages | **Routing** |

### Conflict-Prevention Rules (GSAP vs. Motion vs. Lenis)
1. **Never animate the same element's `transform` or `opacity` with both GSAP and Motion.**
   * *Pattern:* Outer section wrapper / background uses **GSAP**; inner cards, buttons, and modals use **Motion**.
2. **Use `useGSAP()` from `@gsap/react`** inside React components so ScrollTrigger instances clean up automatically on route change.
3. **Scope Lenis smartly:** Enable Lenis smooth scrolling on storytelling/scroll pages (Landing, Analytics Overview), and disable or bypass it inside fixed-height scrollable tables and modals (`data-lenis-prevent`).
4. **Don't build 3D humans:** Use real/stock optimized looping grocery videos (`<video>`) for shoppers walking with bags—video looks far more realistic and runs way faster than rigged 3D characters.

---

## 3. Page-by-Page Living UI & Animation Blueprint

| Page / Route | Background Living Layer | Foreground Interactive Effects & Stack |
| :--- | :--- | :--- |
| **`/login` (Welcome & Shop Access)** | Full-screen looping *mudi dokan* video with shoppers carrying bags + dark warm gradient blend + GSAP subtle zoom | **Spline** 3D floating grocery/storefront badge + **Magic UI** shimmering headline + **Motion** glassmorphic login card (Demo Shop A / Shop B quick switch) |
| **`/dashboard` (Main Shop Command Center)** | Blended ambient grocery aisle video (`opacity-20`–`30%` behind glass cards) + subtle GSAP scroll parallax | **Magic UI** animated KPI number tickers (*Total Stock Value, Losses Prevented, High-Risk Items*) + **Motion** staggered card entrance + **Aceternity UI** spotlight cards |
| **`/risk-radar` (AI Retail Risk Radar)** | Moody dark retail shelf backdrop with subtle drifting grid/particles | **Three.js / R3F** mouse-reactive 3D radar sphere/nodes + **GSAP** animated risk meter sweeps + **Aceternity UI** pulsing crimson/amber borders on High-Risk batches + clickable "Explain Risk" drawer |
| **`/expiry-rescue` (Dynamic Expiry Rescue)** | Blended store checkout/shelf scene with soft motion | **Motion** `layoutId` shared-element morphing when toggling between *"10% Discount"*, *"Bundle Offer"*, and *"Transfer Surplus"* + live mock ৳ recovery calculator |
| **`/stock-exchange` (Neighbourhood Stock Exchange)** | Blended neighbourhood street/shops backdrop | **Spline / Three.js** interactive Shop A ↔ Shop B network arc + **Motion** swipe/accept offer cards + live animated inventory counter update + **Safety Lock badge** blocking expired batches |
| **`/inventory` (Smart Batch Inventory & Anomaly Check)** | Subtle low-opacity store shelf ambiance (kept calm for fast table reading) | **Aceternity UI** hover spotlight rows + **Motion** modal for "Barcode Scan Simulator" with CSS/GSAP animated laser scan line + FIFO batch expiry pills + Anomaly alert badge |
| **`/forecast` (Demand Forecast & Restock)** | Soft atmospheric gradient + faint retail backdrop | **GSAP** ScrollTrigger reveal + **Recharts** smoothly drawing actual vs. predicted demand curves + interactive weekend/festival demand toggle (static Round 1 JSON scenarios) |
| **Global Bangla Voice Assistant Drawer** | Blurred backdrop (`backdrop-blur-lg`) | **Motion** slide-up drawer + animated voice waveform bars + preset Bangla demo chips (*"Ajke 15 packet biscuit bikri hoyeche"*) → `"Confirm Stock Update"` interactive flow |

---

## 4. Implementing the Blended Moving Grocery Shop Background (Reference Pattern)

To guarantee smooth 60fps performance and crisp text readability on every page:

```tsx
// Conceptual React + Tailwind + GSAP pattern for Round 1 Static UI
// Place inside src/components/layout/LivingShopBackdrop.tsx

<div className="fixed inset-0 -z-10 overflow-hidden bg-slate-950 pointer-events-none">
  {/* 1. Looping Grocery Video (shoppers moving with bags) */}
  <video
    autoPlay
    loop
    muted
    playsInline
    poster="/media/shop-poster.jpg"
    className="h-full w-full object-cover opacity-30 scale-105 will-change-transform"
  >
    <source src="/media/mudi-shop-loop.webm" type="video/webm" />
    <source src="/media/mudi-shop-loop.mp4" type="video/mp4" />
  </video>

  {/* 2. Atmospheric Blend Layer */}
  <div className="absolute inset-0 bg-gradient-to-br from-emerald-950/70 via-slate-950/80 to-amber-950/60 mix-blend-multiply" />

  {/* 3. Readability Vignette for Glass Cards */}
  <div className="absolute inset-0 bg-slate-950/45 backdrop-blur-[2px]" />
</div>
```

### Media Optimization Checklist
* Keep each looping video under **2–4 MB** (720p, 24–30fps, stripped audio track, encoded in `.webm` + `.mp4` fallback).
* Always provide a `poster` JPG/WebP image so first paint is instant even on slow campus Wi-Fi during Demo Day.
* Support `@media (prefers-reduced-motion: reduce)` by pausing heavy parallax/3D loops if the user's OS requests reduced motion.
* Lazy-load Three.js / Spline scenes with `React.lazy()` + `<Suspense>` so the initial bundle loads fast.

---

## 5. Round 1 Static Frontend Folder Structure (Pre-Dec 11 Compliant)

> **Reminder:** Keep zero backend, database, or AI/ML code in the repo before Dec 11, 12:00 PM. All Round 1 interactivity runs cleanly via typed static datasets and React state.

```text
src/
├── assets/
│   └── media/                  # Compressed looping grocery videos & blended posters
├── components/
│   ├── layout/
│   │   ├── LivingShopBackdrop.tsx
│   │   ├── Navbar.tsx
│   │   └── PageTransition.tsx  # Motion AnimatePresence wrapper
│   ├── three/
│   │   ├── RiskRadarCanvas.tsx # Mouse-reactive R3F radar scene
│   │   └── NetworkNodes.tsx    # Neighbourhood exchange 3D nodes
│   ├── ui/                     # Selective Aceternity UI & Magic UI components
│   └── voice/
│       └── BanglaVoiceDrawer.tsx
├── data/
│   └── mockRetailData.ts       # Static Round 1 shop A/B batches, risks, forecasts
├── pages/
│   ├── LoginPage.tsx
│   ├── DashboardPage.tsx
│   ├── RiskRadarPage.tsx
│   ├── ExpiryRescuePage.tsx
│   ├── StockExchangePage.tsx
│   ├── InventoryPage.tsx
│   └── ForecastPage.tsx
└── App.tsx
```

---

## 6. Installation Commands & Official References

Run inside your Vite + React + TypeScript workspace:

```bash
# 1. Core Animation & Smooth Scroll
npm install gsap @gsap/react motion lenis

# 2. 3D Environments (Three.js + React Three Fiber)
npm install three @react-three/fiber @react-three/drei

# 3. Routing, Charts, Icons & Notifications
npm install react-router-dom recharts lucide-react react-hot-toast

# 4. Tailwind CSS
npm install tailwindcss @tailwindcss/vite
```

*(Optionally add `@splinetool/react-spline` when embedding exported Spline 3D scenes.)*

### Official Documentation
* **GSAP:** https://gsap.com/
* **Motion:** https://motion.dev/
* **Three.js:** https://threejs.org/
* **React Three Fiber:** https://r3f.docs.pmnd.rs/
* **Spline:** https://spline.design/
* **Lenis:** https://lenis.darkroom.engineering/
* **Aceternity UI:** https://ui.aceternity.com/
* **Magic UI:** https://magicui.design/
