# 09 — EDITORIAL REVIEW & AUDIT LOG
## *THE AI GOLD RUSH: WHO PAYS FOR THE FUTURE?*
**Phase 2 / 2.1 Deliverable | Reviewer:** Independent Fact-Checker & Commissioning Editor | **Updated:** December 27, 2026  
**Target Audited:** [06_SCREENPLAY_V1.md](file:///d:/surya/My%20projects/Git%20projects/video_automation/06_SCREENPLAY_V1.md) vs. [02B_APPROVED_CLAIMS_FOR_SCREENPLAY.md](file:///d:/surya/My%20projects/Git%20projects/video_automation/02B_APPROVED_CLAIMS_FOR_SCREENPLAY.md) & [02_CLAIM_LEDGER.csv](file:///d:/surya/My%20projects/Git%20projects/video_automation/02_CLAIM_LEDGER.csv)

---

## 1. Commissioning Verdict
**PASS — READY FOR HUMAN PRODUCTION APPROVAL (following Phase 2.1 polish).**

The initial Phase 2 draft carried strong investigative architecture and disciplined epistemic tagging, but ran overly dense (`2,147` strict whitespace words) and contained a factual water-scope slip (`SC-03`), an unbacked institutional reference (`SC-08`), and several subtle rounding/date/tone caveats. All Phase 2 and Phase 2.1 corrections are now applied cleanly in `06_SCREENPLAY_V1.md`, `07_STORYBOARD.csv`, and `02_CLAIM_LEDGER.csv` (expanded from `108` to **`117` formal claims**).

---

## 2. Phase 2 Editorial Fixes Applied (16 Core Catches)

| # | Scene | Issue Caught | Resolution Applied |
| :---: | :---: | :--- | :--- |
| 1 | `SC-01` | *"four continents"* continuity error; *"legacy"* vs 2026 modal 11 kW rack | Updated to **"five continents"** and **"typical" rack**; tightened cold open. |
| 2 | `SC-03` | `151M m³` TSMC water called *"consumed... after recycling"* | Corrected to **"external water intake"** distinguishing 18% reclaimed substitution; qualified `"70%"` as estimated. |
| 3 | `SC-04` | Truncated rounding (`791B`, `215B`), `"astonishing"` tone | Rounded cleanly (`792B`, `216B`), added **"cyclical memory shortage"** caveat, tightened syntax. |
| 4 | `SC-05` | `$581.7B` M&A/VC conflation beside crane footage; missing `Oracle FY26` | Moved `$581.7B` into graphic footnote w/ scope label; added **`incl. Oracle FY26`**. |
| 5 | `SC-06` | Missing Amazon `"company-wide"` & BIS `"mid-2025"`; *"quiet warning"* | Added both qualifiers; replaced with **"policy bulletin."** |
| 6 | `SC-07` | `"unrecorded commitment"` (ASC 842 footnote nuance); `"Suddenly..."` | Changed to **"off-balance-sheet future commitment"** and calmer **"Gradually..."** |
| 7 | `SC-08` | Unbacked `"London and Frankfurt"` refs; `"quietly shrunk"` | Narrowed to verified **"Basel and Washington"** (BIS/IMF); changed to **"scaled back."** |
| 8 | `SC-09` | Overload + missing `"at least"` on `$4.2T` gap; `"forcing"` | Tightened + Phase 2.1 **Bain 25% assumption & non-deficit wording** (see §3). |
| 9 | `SC-10` | `"monopoly pricing"` strawman | Replaced with **"high, software-like margins."** |
| 10 | `SC-11`–`SC-12` | Steel-man missed `IND-31` (*QJE* productivity) & new-markets thesis | Added **peer-reviewed *QJE* data**, **pre-training** qualifier, *"decades that followed"*, **2s silence**. |
| 11 | `SC-13`–`SC-14` | Missing `"electricity"` & *"all data centres"* spoken reminders | Added both clip-safe qualifiers; kept exact decimals on graphics. |
| 12 | `SC-15` | 177 WPM density; Johor proposal caveat; PJM auction-year mix | Separated PJM years cleanly; noted early Johor land-bank proposals; cut spoken decimals. |
| 13 | `SC-16` | 188 WPM density; unverified `"billions of prompts a day"` | Tightened cleanly; replaced with **"massive daily volume"**; refined in Phase 2.1 (see §3). |
| 14 | `SC-17` | `"June and July 2026"` before Nov 2026 Meta report | Changed to **"In 2026..."**; softened `"80.85"` to **"nearly 81 million metric tons."** |
| 15 | `SC-18` | Missing **`card-hours`** & **`FP16 ≠ US H100/B200 eq.`** | Added both graphic caveats; softened *"aggressive"* → **"rapid."** |
| 16 | `SC-19`–`SC-20` | `"money secured"` on planned `$265B`; unlabelled GPU mix | Changed to **"when money is pledged"**, tagged **"heterogeneous mix"**, aligned `Equity Investors`. |

---

## 3. Phase 2.1 Final Editorial Polish Applied

1. **Global Storytelling (De-Roll-Call Pass):** Reframed `SC-04` (industrial division of labour rather than country checklist), `SC-16` (thematic drought/aquifer friction rather than a four-country roll-call), and `SC-19` (**three strategic models** — *Public Utility*, *Sovereign Capital*, *Onshored Fabs* — rather than a geographic showcase).
2. **Claim & Source Completeness (`CTX-01`–`CTX-09`):** Formally logged and linked **AlphaFold** (2024 Nobel Chemistry, `nobelprize.org`), **GenCast** (*Nature* Dec 2024), **GNoME** (*Nature* Nov 2023), **Finland Espoo** (`fortum.com`), **Chile Cerrillos** (Feb 27, 2024 court ruling), **Uruguay Canelones**, **Mexico Querétaro**, **Spain Aragón**, and **Kenya Olkaria** into `02_CLAIM_LEDGER.csv` (**117 total rows**) and `02B_APPROVED_CLAIMS_FOR_SCREENPLAY.md`.
3. **CRITICAL Nuance Caught — Kenya Olkaria (`CTX-09`):** Search verification confirmed the May 2024 `$1B` Olkaria geothermal campus initiative subsequently faced **grid-capacity and timeline hurdles** (a 1 GW build rivals Kenya's national grid scale). Updated `SC-16` narration & graphic so the documentary never oversells Olkaria as an effortless completed win.
4. **Financial Accuracy — Bain `$6T` / `$4.2T` Scenario:** Rewrote `SC-09` narration & graphic to explicitly explain Bain's formula (`$1.5T/yr CapEx in 2031 ÷ 25% assumed CapEx-to-revenue = $6.0T/yr required`) and state plainly: ***"That isn't a measured deficit today; it's an assumption of massive new markets yet to exist."***
5. **Removed Unsupported Numerical Regional Balance Score:** Replaced arbitrary numeric `/10` ratings from earlier editorial draft with qualitative assessment below.
6. **Production Practicality Optimization (`07_STORYBOARD.csv`):** Added `template_or_motif_id` and `asset_strategy` columns to reduce unnecessary AI-video generation — prioritizing reusable motion-graphics templates, still-image Ken Burns camera moves, and curated stock/archival assets.

---

## 4. Qualitative Global Balance Assessment

Rather than assigning an arbitrary numerical score, the editorial review evaluates whether each act maintains a genuinely global lens without centring any single nation:

- **Act I (Hardware Supply Chain):** Strong multi-continental weave. Europe (lithography/optics), East Asia (foundry/memory), North America (design/memory), and Southeast Asia (packaging/testing) enter strictly as interconnected links in one physical chain.
- **Act II (Financial Plumbing):** Tilts visibly toward **US SEC and Moody's disclosures** because US public filings provide the most transparent audited window into global hyperscaler leverage — a disclosure asymmetry the narration **explicitly names** (`SC-06`), while balancing with China's top platforms, Gulf sovereign capital, and global central-bank framing (BIS/IMF).
- **Act III (Economics & Steel-Man):** Conceptually global, balancing skeptical Western consulting/ratings estimates (Bain, Moody's, McKinsey) with global efficiency research (Epoch AI), open-weight US–China convergence, peer-reviewed productivity gains (*QJE*), and scientific breakthroughs.
- **Act IV (Electricity, Water & Emissions):** Broadest multi-regional evidence base — Northern Europe (Ireland vs. Finland), Southeast Asia (Singapore/Johor), North America (PJM), Latin America & Southern Europe (Chile, Uruguay, Mexico, Spain), and East Africa (Kenya geothermal, with honest grid-constraint caveat). *Minor limitation noted:* China's domestic grid/water mix is not separately profiled in Act IV due to runtime discipline and data-granularity limits.
- **Act V (Strategic Playbooks & Closing):** Organized cleanly by **competing institutional models** (cancelled subsidies, idle regional compute, public utility compute, sovereign wealth, onshored fabs) rather than national scorekeeping, closing on four universal economic layers carrying the bill.

*Editorial conclusion:* The film uses countries and regions strictly as **evidence supporting global themes** — not as a geopolitical contest centred on India, the US, China, or any single state.
