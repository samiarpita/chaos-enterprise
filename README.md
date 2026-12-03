# MudiMitra (`chaos-enterprise`)

**AI-Powered Neighbourhood Retail Intelligence & Stock Rescue Network**  
Built for **Aethermind 2026 — The National Innovation Challenge (BRAC University Computer Club)** by **Team Code & Chaos**.

> **Live Round 1 Prototype:** https://chaos-enterprise.netlify.app/  
> **Category:** Section 2.3 — Daily Goods (FMCG) and Retail  
> **Competition Theme:** AI and Software for Social Good with a Sustainable Business Model  
> **UN SDGs:** Primary — **SDG 12 (Target 12.3)** | Secondary — **SDG 8 (Target 8.3)**  
> **License:** [MIT License](./LICENSE)

---

## Rulebook Compliance Notice (Round 1)

> **Important (Aethermind 2026 Section 3.2 & Section 5.3):**  
> Prior to **December 11, 2026 at 12:00 PM**, this repository contains **ONLY the Round 1 Static Interactive Frontend Mockup and Project Documentation**.  
> All backend logic, database schemas, external API integrations, and AI/ML model implementations are strictly deferred until the official **Round 3 10-Day Build Phase (December 11 – December 20, 2026)**.

---

## Documentation Index

* **[MudiMitra Unified Idea & Execution Blueprint](./docs/MUDIMITRA_IDEA_DOC.md)** — Full problem analysis (Section 2.3), 3-layer product scope, non-wrapper AI design, business model, SDG KPIs, and 10-day build plan.
* **[Immersive UI & Animation Architecture Spec](./docs/UI_ANIMATION_SPEC.md)** — Complete Round 1 frontend stack, page-by-page living UI effects, blended moving shop backgrounds, conflict-free GSAP/Motion/Three.js rules, and installation commands.

---

## Project Overview

Millions of small neighbourhood grocery shops (*mudi dokans*) in Bangladesh rely on manual stock tracking, intuition-based purchasing, and isolated operations. This leads to hidden shelf expiries, frequent stockouts, wasted working capital, and difficulty spotting product or supplier anomalies.

**MudiMitra** solves this through three connected layers:
1. **Core Section 2.3 Foundation:** Batch-wise smart inventory (with Barcode & Bangla Voice-to-Action mockups), demand forecasting & restock guidance, and expiry/anomaly alerts.
2. **Signature Differentiators:**
   * **AI Retail Risk Radar:** Proactive financial risk scoring (`Stockout`, `Overstock`, `Expiry`) with estimated ৳ loss exposure.
   * **Dynamic Dead-Stock & Expiry Rescue Engine:** Recommends actionable discounts, bundles, or transfers with estimated recovery value.
   * **Neighbourhood Stock Exchange & Demand Pulse:** Connects nearby shops to safely redistribute eligible surplus stock (blocking expired/unsafe items) and share anonymized local demand spikes.
3. **Phase 2 Roadmap:** Supplier negotiation assistant, product substitution intelligence, cash-flow/credit readiness profile, and "what-if" business simulator.

---

## Frontend Technology Stack (Round 1 Interactive UI)

* **Core Framework:** React + Vite + TypeScript + Tailwind CSS
* **Scroll & Cinematic Choreography:** GSAP (`@gsap/react`) + ScrollTrigger + Lenis
* **Component & Route Micro-Interactions:** Motion (`motion/react` / Framer Motion)
* **3D Scenes & Mouse-Reactive Elements:** Three.js (`@react-three/fiber`, `@react-three/drei`) + Spline Viewer support (`public/scenes/portal-store.splinecode`)
* **UI Effects & Vector Animations:** Aceternity-style Spotlight & BorderBeam + Magic-style Shimmer & NumberTicker + LottieFiles (`lottie-react`)
* **Data Visualization & Icons:** Recharts + Lucide React + React Router DOM + React Hot Toast

### Live Prototype Routes (`https://chaos-enterprise.netlify.app/`)
* `/` — Landing Showcase & Live Store Intelligence Preview
* `/portal` — Shopkeeper Portal (3D Storefront + Shop A / Shop B Demo Switcher)
* `/customer` — Lightweight Customer Portal (Barcode/Expiry Verification & Nearby Rescue Deals)
* `/dashboard` — Main Shop Command Dashboard (Counter Sales, Quick Restock, Risk & Pulse Cards)
* `/risk-radar` — AI Retail Risk Radar (Explainable Risk Scores & Loss Exposure)
* `/expiry-rescue` — Dynamic Dead-Stock & Expiry Rescue Engine
* `/stock-exchange` — Neighbourhood Stock Exchange (Shop A ↔ Shop B Transfers + Safety Lock)
* `/inventory` — Smart Batch Inventory (FIFO, Barcode Scan Simulator, Anomaly Flags)
* `/forecast` — 7-Day Demand Forecast & Smart Distributor Restock Advisor + Global Bangla Voice Drawer

### Planned Round 3 Stack *(To Be Implemented After Dec 11, 12:00 PM)*
* **Backend:** Python + FastAPI
* **Database & Auth:** PostgreSQL / Supabase
* **ML & Data Processing:** Pandas, NumPy, Scikit-learn, Statsmodels (custom forecasting, explainable risk scoring, and matching algorithms — **no thin LLM wrappers**)

---

## Getting Started (Frontend Setup)

After scaffolding the Vite + React + TypeScript project, install the frontend dependencies:

```bash
# Core animation, Lottie & smooth scroll
npm install gsap @gsap/react motion lenis lottie-react

# 3D scenes & interactive WebGL
npm install three @react-three/fiber @react-three/drei

# Routing, charts, icons & notifications
npm install react-router-dom recharts lucide-react react-hot-toast clsx tailwind-merge

# Tailwind CSS (Vite plugin)
npm install tailwindcss @tailwindcss/vite
```

*(Note: Aceternity UI and Magic UI components are added selectively as modular components inside `src/components/ui/`.)*

---

## Competition Timeline

* **Dec 04, 2026:** Team Registration Deadline
* **Dec 05, 2026:** Round 1 Preliminary Submission (Deck, 3-min Video, Public GitHub, Deployed Static Frontend)
* **Dec 09, 2026:** Top 50 Announcement
* **Dec 09 – Dec 11, 2026:** Round 2 Finalist Confirmation (Top 40 slots)
* **Dec 11 (12:00 PM) – Dec 20 (11:59 PM), 2026:** Round 3 10-Day Build Phase (commits required on ≥ 8/10 days by all coding members)
* **Dec 21, 2026:** Demo Day at BRAC University Multipurpose Hall (Code Freeze at 2:00 PM)

---

## Disclosure of Tools, Libraries & AI Usage (Rulebook Section 7.2)

Per **Aethermind 2026 Section 7.2**, all external libraries, APIs, media assets, and AI assistance used in this repository are listed transparently below:

| Category | Tools / Libraries / Assets | Usage Purpose |
| :--- | :--- | :--- |
| **Frontend Core** | React, Vite, TypeScript, Tailwind CSS, React Router | Static interactive UI & responsive layout |
| **Animation & 3D** | GSAP, ScrollTrigger, Motion, Lenis, Lottie (`lottie-react`), Three.js, React Three Fiber, Drei, Spline Viewer | Scroll choreography, micro-interactions, vector animations, and 3D scenes |
| **UI & Charts** | Custom Spotlight/Shimmer/BorderBeam effects, Recharts, Lucide React, React Hot Toast | Spotlight cards, animated text/borders, charts, and icons |
| **Background Media** | Grocery market & retail observatory/cart/forecast backdrop visuals | Ambient retail background visuals *(Rulebook Sec 7.2 attribution)* |
| **AI Coding Assistance** | Antigravity AI Assistant | Documentation structuring, UI planning, and code assistance |

*(Any backend APIs or ML libraries added during Round 3 after December 11 will be appended to this table.)*
