# 15 — MOTION GRAPHICS ENGINEERING SPECIFICATION
## *THE AI GOLD RUSH: WHO PAYS FOR THE FUTURE?*
**Coverage:** All **56 `IN_HOUSE_VECTOR` shots** powered by just **8 reusable Remotion (React + TypeScript) templates** + **`2` reused template instances** (`SH-031`, `SH-078`).  
**Golden Rule:** **Never** ask generative AI to render numbers, charts, maps, or documents. Every single factual pixel comes directly from `02_CLAIM_LEDGER.csv` synced to JSON via Python!

---

## 1. Shared Design Tokens (`tokens.ts` — Locked to `08_VISUAL_STYLE_GUIDE.md`)

```ts
export const TOKENS = {
  bg: "#0B0F14",           // Void Slate
  grid: "#1C2632",         // Rack Steel
  text: "#F2EFE9",         // Archival Chalk
  meta: "#8A95A5",         // Lead Grey
  cobalt: "#2F8CFF",       // Liquid Cobalt (compute / baseline)
  amber: "#E89B2D",        // Substation Amber (power / debt / [PROJ.])
  terracotta: "#C94A38",   // Oxide Terracotta (risk / gap / [SCENARIO])
  teal: "#2CA89D",         // Geothermal Teal (efficiency / clean)
  fonts: {
    display: "Inter Display, IBM Plex Sans, sans-serif",
    body: "IBM Plex Sans, sans-serif",
    mono: "IBM Plex Mono, monospace",
  },
  easing: "cubic-bezier(0.22, 1, 0.36, 1)", // Calm deceleration, zero bounce!
  resolution: { w: 3840, h: 2160, fps: 24 },
  safeMarginPx: { x: 240, y: 160 }, // Broadcast action/title safe at 4K
};
```

**Mandatory Epistemic Pill Badges** (top-right inside safe margin, `IBM Plex Mono`, `44px` @ 4K):
`[MEASURED]` (Chalk) · `[EST.]` (Cobalt) · `[PROJ.]` / `[GUIDE]` (Amber) · `[SCENARIO]` (Terracotta) · `[CAVEAT]` (inline Amber pill beneath any scoped stat).

---

## 2. The 8 Reusable Templates

### Template 1 — `TPL-DATA-CARD` (**16 shots**: `SH-011, SH-015, SH-018, SH-036, SH-040, SH-045, SH-046, SH-047, SH-053, SH-055, SH-056, SH-059, SH-088, SH-100, SH-105, SH-111`)
- **Purpose:** Clean editorial stat card, lower-third, footnote strip, or dual metric comparison.
- **Layout & Hierarchy:** Overline (`Mono`, 44px, `#8A95A5`) → Hero Metric (`Display Bold tabular-nums`, 144px–200px, `#F2EFE9`) → Supporting subtitle (`Sans`, 56px) → Caveat Pill (`Mono`, 40px, Amber outline) → Bottom Source + Date line (`Mono`, 34px, `#8A95A5`).
- **Animation:** Opacity `0→1` + translateY `+24px→0` (`0.55s`), hold completely still (`≥3.5s` reading time), clean fade-out (`0.35s`).
- **Props Schema:** `{ claimIds: string[], badge: BadgeType, overline: string, heroValue: string, unit: string, subtitle?: string, caveat?: string, sourceLine: string, accentColor: string }`
- **Key Bound Data Examples:**
  - `SH-011` (`SC-02`): **ASML FY2025: €32.67B** · `48 EUV systems recognized (incl. 2 High-NA)` `[MEASURED]`
  - `SH-018` (`SC-25`): **TSMC 2025: ~28.8 TWh elec** *(of 30.99 TWh all-source)* · **151M m³ external water intake** *(18% Taiwan reclaimed)* `[MEASURED]`
  - `SH-040` (`FIN-14`): **Meta/Blue Owl Hyperion JV** · `80/20 equity · $27.3B senior notes · 6.581% · due May 2049` `[MEASURED]`
  - `SH-053` (`FIN-23`): **Bain Modeled Gap: ≥$4.2T ($4.2–4.8T)** — `[CAVEAT: NOT a measured cash deficit]` `[SCENARIO / PROJ.]`
  - `SH-088` (`ECW-08/09`): **PJM** `24/25: $28.92 | 25/26: $269.92 (Dom $444.26) | 26/27: $329.17 cap` · **IMM: $29.4B (4 auctions)** `[MEASURED / EST.]`
  - `SH-105` (`IND-18/19`): **China: >2,450 EFLOPS** *(mixed-precision FP16 ≠ H100 eq.)* · **~36.8% utilization (3.8B vs 1.4B card-hours)** `[MEASURED / EST.]`
  - `SH-111` (`SC-16/22`): **TSMC AZ: $265B official total** *(clarified Dec 4, 2026)* · **67,000 US talent gap (2030)** `[MEASURED / PROJ.]`

### Template 2 — `TPL-BAR-CHART` (**12 shots**: `SH-005, SH-023, SH-024, SH-028, SH-030, SH-035, SH-052, SH-058, SH-080, SH-097, SH-099, SH-103` + reused `SH-031`)
- **Purpose:** Proportional horizontal/vertical bar comparisons with zero misleading axis truncation (baseline strictly `0`!).
- **Animation:** Axis rules fade (`0.25s`) → bars wipe smoothly left-to-right / bottom-to-top (`0.9s`, staggered `0.15s`), numbers tick cleanly via `interpolate()` in exact tabular numerals → minimum `3s` static hold.
- **Props Schema:** `{ title: string, unit: string, bars: {label:string, value:number, display:string, color:string, badge?:string, note?:string}[], caveat?: string, source: string, claimIds: string[] }`
- **Key Bound Data Examples:**
  - `SH-005` (`IND-12/13`): `10 kW` typical global modal rack vs `132 kW` GB200 NVL72 nominal (`up to 192 kW peak`) `[MEASURED SPEC]`
  - `SH-023/024` (`SC-01/06/07/08`): Global Chips `$791.7B` · NVIDIA `$215.9B` · SK Hynix `KRW 97.15T` · Micron `$133.19B / 80.7% GAAP GM` `[CAVEAT: Cyclical DRAM spike]`
  - `SH-028/030` (`FIN-08/10`): Big 4 US `$730–790B` / incl. Oracle FY26 `$790–860B` · IMF `>$4T by 2029` `[GUIDE / PROJ.]`
  - `SH-052` (`FIN-23/24`): `$100–130B` est. direct AI rev vs Bain `$1.5T ÷ 25% = $6.0T/yr` `[SCENARIO / PROJ.]`
  - `SH-080` (`ECW-10`): Ireland `5% (2015) → 23% (2025, 7,663 GWh)` vs Households `28%` `[MEASURED — CSO Jul 7, 2026]`
  - `SH-097/099` (`ECW-13/14/17`): Google `14.47 MMT (+81% vs 2019)` / `18.85 MMT GHG Protocol` · Amazon `80.85 MMT` `[CAVEAT: Corporate-wide incl. retail]`
  - `SH-103` (`SC-18`): EU 2030 Chip Share: Target `20%` vs ECA Projected `11.7%` `[PROJ.]`

### Template 3 — `TPL-CURVE-CHART` (**11 shots**: `SH-034, SH-039, SH-049, SH-050, SH-051, SH-057, SH-064, SH-074, SH-075, SH-086, SH-098`)
- **Purpose:** Time-series lines, multi-scenario fan charts, logarithmic price drops, and baseline-divergence reveals.
- **Animation:** SVG `stroke-dashoffset` draw-on (`1.2–1.8s`, smooth calm easing), reference lines dotted `#8A95A5`, direct endpoint labels (zero clunky legends!).
- **Key Bound Data Examples:**
  - `SH-034` (`FIN-12`): BIS Bulletin No. 120 US IT/computing investment vs dot-com peak (`~5%` US GDP mid-2025)
  - `SH-057` (`IND-29`): GPT-3.5 API price logarithmic plunge `$20.00 → $0.07/1M tokens` (`>280×`, Nov 2022–Oct 2024)
  - `SH-064` (`IND-27`): Epoch AI pre-training compute halving (`~8 mo`, 2012–2023)
  - `SH-074/075` (`ECW-01/02/03`): IEA `415 TWh (2024)` → `485 (2025)` → `670 / 800 / 945 / >1,260 TWh (2030)` `[CAVEAT: ALL data centres]`
  - `SH-098` (`ECW-15`): Microsoft `~+58% vs FY2020 (20.3–21.1 MMT)` *(Jul 9, 2026 report; REC pause noted)*

### Template 4 — `TPL-INVOICE-STRIP` (**6 shots**: `SH-027, SH-041, SH-076, SH-092, SH-102, SH-117`)
- **Purpose:** Signature visual motif of the entire documentary! Slim bottom horizontal bar (`height: 112px @ 4K`) with 4 persistent slots: `1. DEBT & LEASES` · `2. GRIDS & RATEPAYERS` · `3. WATER` · `4. TAX SUBSIDIES` — lighting sequentially in Substation Amber `#E89B2D` across Acts II–V, then expanding smoothly upward at **`SH-117`** into the 4-column closing ledger (*Bondholders & Pensions*, *Ratepayers & Watersheds*, *Taxpayers & Sovereign Funds*, *Equity Investors*).
- **Animation:** Gentle 0.4s opacity/accent border glow (`0%→100%`); vertical expansion at `SH-117` uses smooth `spring({damping: 200})` over `1.4s`.

### Template 5 — `TPL-MAP-GLOBAL` (**4 shots**: `SH-007, SH-013, SH-042, SH-084` + reused `SH-078`)
- **Purpose:** Natural Earth equal-area dark-slate flat projection (`d3-geo` / `topojson-client` inside Remotion — zero distorted Web Mercator!), zero hemisphere bias.
- **Animation:** Camera pan/zoom via smooth interpolated projection center/scale (`1.6s`) + SVG arc sweep (`#2F8CFF` supply chain / `#E89B2D` capital flows) + clean minimalist pulsing rings.

### Template 6 — `TPL-TITLE-CARD` (**4 shots**: `SH-001, SH-067, SH-119, SH-120`)
- **Purpose:** Opening blinking cursor (`#F2EFE9`, `1 Hz`), *JEVONS PARADOX* concept card, closing title, and end source-register credit roll.
- **Note:** Zero drop shadows, generous letter spacing (`+0.04em` titles), exact `SH-001 ↔ SH-118` bookend geometry!

### Template 7 — `TPL-FLOW-DIAGRAM` (**2 shots**: `SH-019, SH-044`)
- **Purpose:** Specialization chain (`Memory · Packaging · Testing`) and 4-node circular financing loop (`Chipmakers → Cloud Platforms → AI Labs → Neoclouds`).
- **Animation:** Node fade-in (`0.2s` stagger), animated dashed directional SVG flow paths (`stroke-dashoffset` constant gentle velocity).

### Template 8 — `TPL-DOC-HIGHLIGHT` (**1 shot**: `SH-033`)
- **Purpose:** Authentic clean typography recreation of **BIS Bulletin No. 120** header (`Jan 7, 2026`, Aldasoro, Doerr & Rees) — smooth 2-second semi-transparent Amber (`rgba(232,155,45,0.28)`) highlighter sweep across *"from cash flows to debt"* & `~1% US GDP` excerpt. *No fake stamps, no altered document text!*

---

## 3. Data-Binding Integrity Rule
Every Remotion shot prop object **must carry `claimIds: string[]`** matching `02_CLAIM_LEDGER.csv`. A pre-render Node/Python check aborts rendering if any displayed value lacks a verified ledger ID, publication date, or required caveat badge.
