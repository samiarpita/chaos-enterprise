# MudiMitra — AI-Powered Neighbourhood Retail Intelligence & Stock Rescue Network

> **Competition:** Aethermind 2026 — The National Innovation Challenge (BUCC)  
> **Category:** Section 2.3 — Daily Goods (FMCG) and Retail  
> **Theme Alignment:** AI and Software for Social Good with a Sustainable Business Model  
> **Primary UN SDG:** SDG 12 (Target 12.3) | **Secondary UN SDG:** SDG 8 (Target 8.3)  
> **Tagline:** *Smarter Inventory. Lower Losses. Stronger Local Businesses.*

---

## 1. Executive Summary

**MudiMitra** is an AI-powered retail intelligence and stock-rescue platform built for small grocery shops (*mudi dokans*) and neighbourhood FMCG retailers in Bangladesh.

Traditional *mudi dokans* manage stock manually, buy inventory by guesswork, lose money to hidden shelf expiries, struggle to verify product/supplier anomalies, and operate in complete isolation from nearby shops. MudiMitra transforms these fragmented shops into an intelligent, connected local retail network.

Rather than acting as a passive digital ledger or a generic AI prompt wrapper, MudiMitra combines:
1. **Predictive Intelligence** (demand forecasting + financial risk scoring via **AI Retail Risk Radar**),
2. **Preventive Action** (automated recovery strategies via **Dynamic Dead-Stock & Expiry Rescue Engine**), and
3. **Hyperlocal Collaboration** (surplus redistribution & anonymized local demand trends via **Neighbourhood Stock Exchange**),

all wrapped in an accessible **Bangla-first interface** with barcode and voice-assisted entry.

---

## 2. Problem Statement (Aligned with Rulebook Section 2.3)

Small and medium-sized FMCG retailers in Bangladesh face two core structural problems highlighted in **Aethermind Rulebook Section 2.3**, along with compounding operational gaps:

| Problem Area | Real-World Pain Point in Bangladesh's *Mudi Dokans* | Business & Social Impact |
| :--- | :--- | :--- |
| **Manual Stock Tracking & Slow Restocking** *(Section 2.3)* | Shopkeepers track stock on paper or from memory. Restocking decisions rely on intuition rather than sales velocity, leading to frequent stockouts or capital locked in slow-moving goods. | Missed daily sales, inefficient distributor ordering, and wasted working capital. |
| **Fake Products & Expiry Losses** *(Section 2.3)* | Packaged and perishable FMCG goods expire silently on shelves. Shopkeepers also lack simple tools to cross-check product details, barcodes, or sudden supplier anomalies. | Direct financial loss for retailers and distributors, plus unsafe/wasted food and consumer goods. |
| **Fragmented Shop Ecosystem** | Shops operate independently—Shop A may sit on excess stock nearing expiry while Shop B two streets away runs out of the exact same item. | Avoidable waste in one store alongside unmet customer demand in another. |
| **High Friction in Digital Adoption** | Traditional inventory apps require tedious English/manual typing, making daily recordkeeping unrealistic for busy shopkeepers. | Low retention of conventional POS/inventory software. |

---

## 3. Unified Solution Architecture (3-Layer Scope)

To ensure **100% completion within the 10-day Round 3 build window** while keeping a compelling long-term vision, MudiMitra is structured into three clear layers:

### Layer 1: Core Section 2.3 Foundation (Must-Have MVP)

1. **Smart Batch Inventory & Bangla Voice/Barcode Entry**
   * Track products, purchase/selling prices, quantities, and **batch-wise manufacturing & expiry dates**.
   * Add stock or record daily sales via manual input, **mobile camera barcode scan**, or **Bangla Voice-to-Action**.
   * *Safe Voice Workflow:* Speech (e.g., *"Ajke 15 packet noodles bikri hoyeche"*) → Intent & Entity Extraction → Validation → **Explicit Shopkeeper Confirmation** → Stock Update.

2. **AI Demand Forecasting & Smart Restock Advisor**
   * Analyzes historical daily sales, day-of-week patterns (e.g., weekend cooking oil spikes), and seasonality to predict upcoming demand.
   * Recommends optimal restock quantities and timing for distributor orders—preventing both over-purchasing and stockouts.

3. **Batch Expiry Tracker & Product/Supplier Anomaly Check**
   * Tracks batch-level expiry dates and enforces FIFO ("sell older eligible batches first") alerts.
   * Scans barcodes/QR codes against registered product & manufacturer/distributor metadata to flag **missing info, barcode mismatches, or unusual supplier price spikes** for manual verification.
   * *Honest Technical Scope:* A barcode scan alone cannot certify authenticity; reliable verification relies on trusted manufacturer/distributor records, which MudiMitra flags and logs transparently.

---

### Layer 2: Signature Unique Features (MudiMitra's Competitive Edge)

4. **AI Retail Risk Radar**
   * Turns raw inventory counts into **proactive financial risk intelligence** with explainable risk scores (`Low`, `Medium`, `High`) and estimated potential loss (৳).
   * Monitors four live risk signals:
     * **Stockout Risk:** Items projected to run out before the next restock cycle.
     * **Overstock Risk:** Slow-moving items locking up working capital.
     * **Expiry Risk:** Stock where `current_quantity > predicted_sales_before_expiry`.
     * **Demand Anomaly Risk:** Sudden shifts in sales velocity.
   * *Example Output:* *"25 packets of Biscuit X in stock. Predicted sales before expiry: 8 packets → **High Expiry Risk (Est. Loss: ৳340)**. Recommended Action: Trigger Rescue Plan."*

5. **Dynamic Dead-Stock & Expiry Rescue Engine**
   * Goes beyond passive expiry alerts by computing **concrete recovery options** and estimating recoverable Taka for each:
     * Suggest a targeted **discount percentage** (e.g., 10%–20% markdown to accelerate sell-through before expiry).
     * Recommend **promotional bundles** with fast-moving items.
     * Propose **surplus transfer** to nearby high-demand shops.
     * Recommend reducing the next purchase quantity (or donating eligible items through authorized partners).
   * *Human-in-the-Loop Rule:* Discounts and transfers are AI recommendations; the shopkeeper always makes the final decision.

6. **Neighbourhood Stock Exchange & Anonymized Demand Pulse**
   * **Surplus Redistribution Network:** Connects nearby *mudi dokans* so Shop A can list eligible overstocked items and Shop B (experiencing a shortage or higher demand) can claim/purchase them quickly—updating both inventories automatically upon confirmation.
   * **Strict Food Safety Rule:** Expired, recalled, damaged, or unsafe batches are strictly blocked from listing or transfer.
   * **Collective Demand Pulse:** Aggregates **anonymized, consent-based** neighbourhood demand signals (e.g., a sudden area-wide surge in bottled water or ORS) so participating stores prepare stock proactively without exposing private shop sales data.

---

### Layer 3: Phase 2 / Post-Hackathon Roadmap (Pitch Deck "Future Plan")

These capabilities from the broader MudiMitra vision are scheduled for post-hackathon expansion once the core network is live:
* **AI Supplier Negotiation Assistant:** Compares multi-supplier historical prices and drafts negotiation messages in Bangla.
* **Product Substitution Intelligence:** Suggests in-stock alternatives matched by category, price tier, and margin when a preferred SKU runs out.
* **Cash-Flow Prediction & Smart Credit Readiness Profile:** Forecasts upcoming working capital needs and generates consent-based verified business activity summaries for microfinance/bank partners.
* **AI Retail Business Simulator:** Interactive "what-if" scenario tool (e.g., *"What happens to cash flow if I increase cooking oil stock by 20%?"*).

---

## 4. End-to-End Platform Workflow

1. **Record:** Shopkeeper logs purchases, batch expiry dates, and daily sales (via UI, barcode, or Bangla voice).
2. **Predict:** Forecasting engine estimates product-level demand for the upcoming cycle.
3. **Detect:** AI Risk Radar calculates Stockout, Overstock, and Expiry risks with estimated ৳ impact.
4. **Rescue:** Dynamic Rescue Engine recommends optimal discounts, bundles, or reduced reorders.
5. **Connect:** Neighbourhood Stock Exchange matches eligible surplus stock with nearby shops facing shortages.
6. **Learn:** Completed sales, rescues, and transfers feed back into future demand and risk accuracy.

---

## 5. Technical Architecture & Non-Wrapper AI Methodology

Per **Rulebook Section 7.2**, MudiMitra avoids thin LLM prompt wrappers and implements real data processing, statistical/ML forecasting, and custom decision algorithms.

### Proposed Tech Stack
* **Frontend:** React.js / Next.js + Tailwind CSS + Recharts/Chart.js + Mobile Camera Barcode Scanner (deployed on Vercel)
* **Backend:** Python + FastAPI (deployed on Render/Railway) — *implemented strictly from Dec 11, 12:00 PM onward*
* **Database & Auth:** PostgreSQL / Supabase
* **AI & Data Pipeline:** Python, Pandas, NumPy, Scikit-learn, Statsmodels (Exponential Smoothing / Time-Series), Speech-to-Intent parser for Bangla commands

### Core AI & Algorithmic Components
1. **Demand Forecasting Model:** Compares a moving-average baseline against Exponential Smoothing / Scikit-learn regression (features: historical daily sales, day-of-week, category, stock availability).
2. **Explainable Risk Scoring Engine:** Deterministic + ML-assisted weighted formula combining *days to stockout*, *days to expiry*, *predicted demand coverage*, and *unit cost exposure*, returning human-readable reasons.
3. **Expiry Rescue Optimizer:** Estimates `unsold_units = max(0, batch_qty - predicted_demand_until_expiry)` and evaluates expected recovery value under price-elasticity discount vs. B2B transfer.
4. **Neighbourhood Matching Algorithm:** Matches surplus offers with nearby shops using product ID, safe expiry buffer (`expiry_date - today >= min_shelf_threshold`), distance proximity, and local demand velocity.
5. **Bangla Voice Assistant Pipeline:** `Audio Input → Speech Recognition → Structured Intent & Quantity Extraction → Validation → User Confirmation → Database Commit`.

### Planned Core Database Entities (For Round 3 Implementation)
* `users` & `shops` (`shop_id`, `owner_id`, `shop_name`, `location`, `consent_flags`)
* `products` (`product_id`, `name`, `category`, `barcode`, `unit`)
* `product_batches` (`batch_id`, `shop_id`, `product_id`, `quantity`, `purchase_price`, `selling_price`, `mfg_date`, `expiry_date`)
* `sales` & `purchases` (transaction history & supplier price tracking)
* `suppliers` & `anomaly_logs` (price variance & verification flags)
* `forecasts` & `risk_assessments` (`risk_score`, `risk_type`, `estimated_loss_bdt`, `reason`)
* `redistribution_offers` (`offer_id`, `from_shop_id`, `to_shop_id`, `batch_id`, `quantity`, `status`)

---

## 6. Business Model & Scalability

MudiMitra operates on a **B2B Freemium SaaS + Network Ecosystem** model tailored for Bangladesh's millions of *mudi dokans*:

1. **Freemium Retailer Subscriptions**
   * **Free Tier (৳0/month):** Basic digital inventory, sales logging, and basic expiry alerts (drives mass onboarding).
   * **Starter / Pro Tiers (Illustrative hypothesis: ৳99–৳199/month):** AI Demand Forecasting, AI Risk Radar, Dynamic Expiry Rescue, Neighbourhood Stock Exchange access, and Bangla Voice management.
   * **Business Tier (Illustrative hypothesis: ৳499/month):** Multi-outlet analytics for larger grocery stores/mini-marts.
2. **Stock Exchange Facilitation Fee**
   * Small service/transaction fee on successfully completed surplus stock transfers between shops.
3. **B2B Distributor & FMCG Brand Intelligence**
   * Aggregated, **strictly anonymized** neighbourhood demand heatmaps and restocking signals sold to FMCG distributors to optimize delivery routes and reduce stockouts (never selling identifiable shopkeeper data).

*Validation Plan:* Conduct structured interviews with 10–15 local *mudi dokan* owners prior to Round 1 submission to validate monthly expiry loss, smartphone usage, and willingness to pay.

---

## 7. UN SDG Alignment & Impact KPIs

* **Primary Alignment — SDG 12: Responsible Consumption and Production**  
  * **Target 12.3:** *By 2030, halve per capita global food waste at the retail and consumer levels and reduce food losses along production and supply chains.*  
  * **How MudiMitra Contributes:** Prevents shelf expiry via demand-aligned ordering, Dynamic Expiry Rescue discounts, and hyperlocal surplus redistribution.
* **Secondary Alignment — SDG 8: Decent Work and Economic Growth**  
  * **Target 8.3:** *Promote development-oriented policies that support productive activities and encourage the growth of micro-, small- and medium-sized enterprises.*  
  * **How MudiMitra Contributes:** Equips informal MSME retailers with enterprise-grade AI decision tools to protect profit margins and working capital.

### Measurable Impact KPIs
| KPI | Measurement Method |
| :--- | :--- |
| **Expiry Loss Reduction (%)** | Value of expired goods (৳) before vs. after MudiMitra adoption |
| **Waste Avoided (Units / kg)** | Quantity of near-expiry eligible stock sold via Rescue or Exchange |
| **Stockout Reduction (%)** | Frequency of zero-stock incidents on top-selling SKUs |
| **Surplus Redistributed (৳ / Units)** | Volume of successfully completed Neighbourhood Stock Exchange deals |
| **Forecast Accuracy** | Mean Absolute Error (MAE) between predicted and actual weekly sales |

---

## 8. Competition Compliance & Execution Roadmap (Aethermind 2026)

### Strict Rulebook Compliance Checklist
* [x] Public GitHub repository created on/after **November 25, 2026** with Open-Source License (`MIT`).
* [ ] **Before Dec 11, 12:00 PM:** Repo contains **ONLY static frontend mockup/wireframe and documentation** (zero backend, database, or AI code).
* [ ] **Dec 4, 2026:** Complete Team Registration (2–4 undergrad members, ≥1 STEM member).
* [ ] **Dec 5, 2026 (Round 1 Submission — 4 Public Links):**
  1. Lean Canvas / Pitch Deck (Google Drive PDF, max 7 slides, public view).
  2. Video Pitch (YouTube public/unlisted, max 3 mins: `0:00–0:30` Intro, `0:30–2:25` How It Works & Tech, `2:25–2:45` SDG Target 12.3/8.3, `2:45–3:00` Future Plan).
  3. Public GitHub Repo link.
  4. Deployed Static Frontend Mockup (Vercel/Netlify/GitHub Pages).
* [ ] **Dec 9–11, 2026 (Round 2):** If selected in Top 50, confirm registration within 48 hours (first 40 teams) via bKash/Bank Transfer.
* [ ] **Dec 11 (12:00 PM) – Dec 20 (11:59 PM) (Round 3 — 10-Day Build):**
  * Record commits on **at least 8 of 10 build days**.
  * Every coding team member pushes commits from their own GitHub account.
  * Document all AI tools, APIs, and open-source libraries clearly in `README.md`.
* [ ] **Dec 21, 2026 (Demo Day):** Onsite UI polish (10:00 AM–12:30 PM) → **Code Freeze at 2:00 PM** → 20-minute panel slot (8 min live demo, 5 min business & market pitch, 5 min Q&A, 2 min transition).

---

### 10-Day Build Sequence (Starts Dec 11, 12:00 PM)

| Days | Milestone | Deliverables |
| :--- | :--- | :--- |
| **Days 1–2** | **Backend & Core Inventory** | FastAPI + Supabase/PostgreSQL setup, shop auth, product & batch CRUD, purchase/sales logging, FIFO batch deduction. |
| **Days 3–4** | **Expiry & AI Forecasting** | Expiry alert engine, historical sales seeding, Scikit-learn / Exponential Smoothing demand forecasting API, restock suggestions. |
| **Days 5–6** | **Risk Radar & Rescue Engine** | Explainable risk scoring (`Stockout`, `Overstock`, `Expiry` + ৳ loss), Dynamic Rescue recommendation engine (discount/bundle/transfer). |
| **Days 7–8** | **Neighbourhood Exchange & Voice/Barcode** | Multi-shop transfer listing, safety-lock filter (no expired goods), acceptance workflow updating both shops, barcode anomaly check, Bangla voice intent + confirmation flow. |
| **Days 9–10** | **Testing & Demo Storyboard** | End-to-end QA, realistic Bangladesh *mudi dokan* demo dataset (Shop A & Shop B), live deployment, backup demo recording, final `README.md` disclosure. |

---

## 9. Demo Day Live Presentation Storyboard (8-Minute Demo Flow)

1. **Scene 1 — Shopkeeper Reality:** Open Shop A (*Rahman Store*), show manual/chaotic shelf scenario and daily logging via **Bangla Voice** (*"Ajke 12 liter tel bikri hoyeche"*) + confirmation.
2. **Scene 2 — Barcode & Anomaly Check:** Scan a product barcode to view batch details and show how mismatched/anomalous supplier pricing is flagged.
3. **Scene 3 — Demand Forecast & AI Risk Radar:** Show next week's demand prediction and highlight a **High-Risk batch** (e.g., 25 biscuit packs nearing expiry with ৳340 projected loss).
4. **Scene 4 — Dynamic Expiry Rescue:** Click the Risk Radar alert → Rescue Engine suggests a 10% markdown OR transferring 15 surplus packs to a nearby store.
5. **Scene 5 — Live Neighbourhood Stock Exchange:** Switch to Shop B (*Karim Varieties*) in a second window → Shop B sees the nearby surplus offer, accepts 15 packs → both shops' inventories and **"Losses Avoided (৳)"** update live.
6. **Scene 6 — Measurable SDG & Business Impact:** Show the main dashboard summary (*Waste Avoided, Stockouts Prevented, Monthly ROI vs. ৳199 Pro Plan*) tied to **SDG 12.3 & 8.3**.

---

*Document Purpose: Unified Hackathon Concept & Execution Blueprint synthesizing MudiMitra Concept Drafts 1 & 2 with Aethermind 2026 Official Rulebook requirements.*
