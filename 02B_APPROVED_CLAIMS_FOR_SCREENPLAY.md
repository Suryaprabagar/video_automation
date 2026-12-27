# 02B — FINAL RESEARCH AUDIT & APPROVED-FOR-SCREENPLAY CLAIM LIST
## *THE AI GOLD RUSH: WHO PAYS FOR THE FUTURE?*
**Phase 2, Step 1 Deliverable | Audited:** December 27, 2026

This document audits all **108 claims** in [02_CLAIM_LEDGER.csv](file:///d:/surya/My%20projects/Git%20projects/video_automation/02_CLAIM_LEDGER.csv), documents the resolution of every Priority 2 verification item from [04_RESEARCH_GAPS.md](file:///d:/surya/My%20projects/Git%20projects/video_automation/04_RESEARCH_GAPS.md), flags claims restricted or excluded from narration, and locks the **Approved-for-Screenplay Claim List** used inside [06_SCREENPLAY_V1.md](file:///d:/surya/My%20projects/Git%20projects/video_automation/06_SCREENPLAY_V1.md).

---

## 1. Priority Verification Items Resolved (Phase 2 Audit)

| Item from `04_RESEARCH_GAPS.md` | Resolution Status | Verified Primary Data & Exact Citation |
| :--- | :--- | :--- |
| **BIS Bulletin No. 120 `~5%` US GDP chart** | **RESOLVED** | Confirmed via BIS Bulletin No. 120 (*Financing the AI boom: from cash flows to debt*, Jan 7, 2026, Aldasoro, Doerr & Rees): **total IT/computing-related investment reached ~5% of US GDP by mid-2025** (exceeding 2000 dot-com peak); data centres + IT manufacturing facilities alone = **~1% of GDP** (+0.4 pp/yr avg GDP growth contribution). |
| **IEA *Energy and AI* (Apr 2025) 2030 scenarios & water split** | **RESOLVED** | Confirmed ALL 4 scenarios for global data-centre electricity in 2030: **Base Case 945 TWh** (~3% global), **Lift-Off >1,260 TWh**, **High Efficiency ~800 TWh**, **Headwinds ~670 TWh**. Confirmed **indirect water consumption (power generation) accounts for roughly two-thirds** of total DC water footprint vs. direct on-site cooling. |
| **Stanford AI Index 2026 DC power & H100-eq** | **RESOLVED** | Confirmed: **29.6 GW** AI data-centre power capacity by late 2025 (11.8 GW direct AI chip TDP + cooling/networking/facility; comparable to New York State peak demand) and **17.1 million H100-equivalents** (~3.3×/yr growth since 2022). |
| **Monitoring Analytics `$29.4B` & `$9.33B` citations** | **RESOLVED** | Confirmed on `monitoringanalytics.com`: **\$29.4 billion** irreversible capacity cost increase across four consecutive auctions (**2025/26–2028/29**, *2026 Quarterly State of the Market Report, Jan–Sep 2026*); **\$9.33B (\$9,332,103,858, +174.3%)** for the 2025/26 Base Residual Auction alone (*Part G*). |
| **CSO Ireland 2025 report exact pub date** | **RESOLVED** | **July 7, 2026** (*Data Centres Metered Electricity Consumption 2025*, `cso.ie`): **7,663 GWh (23%)** vs. 6,973 GWh (22%) in 2024 and 5% in 2015; residential combined = 28%. |
| **Google / Amazon / Microsoft 2026 report pub dates** | **RESOLVED** | Google *2026 Environmental Report*: **June 30, 2026** (FY2025). Amazon *2025 Sustainability Report*: **July 1, 2026** (CY2025). Microsoft *2026 Environmental Sustainability Report*: **July 9, 2026** (FY2025). |
| **Moody's `$662B` uncommenced leases context** | **RESOLVED** | Confirmed: out of **\$969B** total undiscounted future lease commitments as of **end-2025** across Amazon, Meta, Alphabet, Microsoft, and Oracle, **\$662B (>two-thirds)** were *uncommenced* (~**113%** of combined adjusted debt). |
| **Bain 2026 *7th Global Technology Report*** | **RESOLVED** | Confirmed on `bain.com` (Sept 2026): **\$6 trillion/year** revenue required by **2031** vs. **\$1.2T–\$1.8T** expected from existing software/consumer apps = **\$4.2T shortfall**. |
| **Still Unresolved / Structural Limits** | **OPEN (Flagged)** | (a) Audited standalone AI-only revenue; (b) AI-only utility metering; (c) AWS absolute water volumes & standalone GHG; (d) Private lab/ByteDance audited financials; (e) Chinese state guidance-fund totals; (f) Amazon/Alphabet/Meta full-year FY2026 10-Ks (due Q1 2027); (g) Secondary recovery rates on GPU-backed debt in a downturn. |

---

## 2. Audit Disposition of All 108 Claims in `02_CLAIM_LEDGER.csv`

- **APPROVED FOR SCREENPLAY (Tier A — 44 core hero claims listed below):** Verified directly against primary/authoritative sources (or explicitly tagged `[EST.]` / `[PROJ.]` / `[SCENARIO]` where used).
- **APPROVED AS BACKGROUND / OPTIONAL GRAPHICS ONLY (54 claims):** Sound supporting claims in `02_CLAIM_LEDGER.csv` not required in spoken narration to avoid stat-fatigue (`IND-04`, `IND-06`, `IND-07`, `IND-10`, `IND-11`, `IND-12`, `IND-14`, `IND-16`, `IND-17`, `IND-20`, `IND-24`, `IND-25`, `IND-26`, `IND-28`, `IND-31`, `SC-03`, `SC-09`, `SC-10`, `SC-12`, `SC-13`, `SC-14`, `SC-15`, `SC-19`, `SC-20`, `SC-23`, `SC-24`, `ECW-04`, `ECW-06`, `ECW-07`, `ECW-11`, `ECW-12`, `ECW-21`, `ECW-22`, `ECW-23`, `FIN-02`, `FIN-03`, `FIN-04`, `FIN-06`, `FIN-16`, `FIN-19`, `FIN-20`, `FIN-25`, `FIN-26`, plus contextual sub-metrics).
- **EXCLUDED OR RESTRICTED FROM SPOKEN NARRATION (10 claims / traps):**
  1. **IND-32 (MIT NANDA "95% pilots fail")** — *Excluded from narration:* non-peer-reviewed snapshot, small sample, 6-month window. Use McKinsey's transparent 88% vs. 37–39% EBIT gap instead (tagged `[SURVEY EST.]`).
  2. **IND-33 (Gartner ">40% agentic canceled")** — *Restricted:* forecast without disclosed empirical sample denominator.
  3. **ECW-20 (Sam Altman 0.34 Wh / 0.32 mL blog claim)** — *Excluded as factual evidence:* unaudited blog post with no methodology. Use Google's peer-reviewed/technical telemetry paper (`ECW-19`) with clear caveats instead.
  4. **ECW-18 (Li et al. 4.2–6.6B m³ 2027)** — *Restricted:* older 2023 baseline *withdrawal* projection; do not cite as *consumption* or current fact.
  5. **TSMC `\$365B` political-stage headline** — *Excluded:* erroneous double-count; use official **`\$265B`** (`SC-16`).
  6. **Nvidia–OpenAI `\$100B` LOI as committed cash** — *Excluded as active commitment:* only mention as *defunct non-binding LOI restructured to `~\$30B` equity* (`FIN-17`).
  7. **Microsoft *2025* report `+23.4%`** — *Superseded:* replaced by *2026* report **`~+58%` vs. FY2020** (`ECW-15`).
  8. **Amazon `80.85 MMT CO₂e` as "AI emissions"** — *Restricted:* must explicitly state *total corporate footprint incl. retail delivery & freight* (`ECW-17`).
  9. **Project Stargate `\$500B` as deployed capital** — *Restricted:* label strictly as *announced aspiration* (`FIN-18`).
  10. **IND-34 (Acemoglu 0.5% / 0.9% GDP)** — *Restricted to optional expert nuance:* framed strictly as one economist's estimate/opinion, not consensus.

---

## 3. Final Approved-for-Screenplay Claim List (44 Hero Claims)

| Claim ID | Exact Approved Figure / Statement | On-Screen Tag | Act |
| :--- | :--- | :--- | :---: |
| **IND-13** | Legacy modal rack ~9–11 kW vs. NVIDIA GB200 NVL72 liquid-cooled rack **120–132 kW nominal (up to 192 kW peak)** | `[MEASURED SPEC]` | I |
| **SC-01** | Global semiconductor sales **\$791.7B** in 2025 (**+25.6% YoY**) | `[MEASURED]` | I |
| **SC-02** | **ASML** (Netherlands): **€32.67B** FY2025 net sales; **48 EUV systems** recognized (2 High-NA); 100% EUV monopoly | `[MEASURED]` | I |
| **SC-04** | **TSMC** (Taiwan): **\$122.42B** FY2025 revenue (+35.9% USD YoY); 74% ≤7nm wafer revenue | `[MEASURED]` | I |
| **SC-05** | **TSMC** captured **69.9%** of global pure-play foundry revenue in 2025 (Samsung 7.2%, SMIC 5.32%) | `[EST.]` | I |
| **SC-06** | **NVIDIA**: **\$215.9B** FY2026 revenue (+65% YoY); **\$193.7B** Data Center (~90%) | `[MEASURED]` | I |
| **SC-07** | **SK Hynix** (South Korea): **KRW 97.15T** FY2025 revenue; **49% operating margin** | `[MEASURED]` | I |
| **SC-08** | **Micron** (US): **\$133.19B** FY2026 revenue (+256% YoY); **80.7% GAAP gross margin** (*cyclical DRAM ASP spike*) | `[MEASURED]` | I |
| **SC-14** | Global ATP/OSAT share: **China ~30%, Taiwan ~28%, Malaysia ~13%** (Penang hub) | `[EST.]` | I |
| **SC-25** | **TSMC** 2025 electricity **~28.76–28.77 TWh** (of 30.99 TWh all-source energy); **151M m³** water (23.53M m³ reclaimed) | `[MEASURED]` | I |
| **IND-01/02** | Global corporate AI investment **\$581.7B (+130% YoY)**; private **\$344.7B (+127.5% YoY)** in 2025 (Stanford AI Index 2026) | `[EST.]` | II |
| **IND-03** | 2025 disclosed *private* AI investment: **US \$285.9B, Europe \$20.9B, China \$12.4B** (*excludes China state funds*) | `[EST. / CAVEAT]` | II |
| **FIN-08** | Combined Big 4 US hyperscalers CY2026 CapEx **~\$730B–\$790B** (**~\$790B–\$860B** incl. Oracle FY26) | `[GUIDE / EST.]` | II |
| **FIN-09** | China top 4 tech firms (ByteDance, Alibaba, Tencent, Baidu) est. **\$100B–\$140B** CapEx in 2026 | `[EST.]` | II |
| **FIN-10** | **IMF (Oct 2026 GFSR)**: **>\$4 trillion** cumulative global AI CapEx projected by 2029 (~75% hyperscalers) | `[PROJ.]` | II |
| **FIN-12** | **BIS Bulletin No. 120 (Jan 7, 2026)**: US DC/fab CapEx **~1% of GDP**; total IT/computing **~5% of GDP** (mid-2025) | `[EST.]` | II |
| **FIN-01** | **Amazon** FY2025 CapEx **\$131.84B**; FCF fell to **\$7.70B** (from \$32.88B FY2024) | `[MEASURED]` | II |
| **FIN-05** | **Microsoft** FY2026 CapEx (incl. finance leases) **\$115.95B**; FCF **\$66.99B** (down from \$71.58B) | `[MEASURED]` | II |
| **FIN-07** | **Oracle** FY2026 CapEx **\$55.66B**; FCF **-\$23.69B**; raised **\$43B debt + \$5B equity** | `[MEASURED]` | II |
| **FIN-13** | Big Tech reached **~11%** of US investment-grade corporate bond supply by mid-2026 | `[EST.]` | II |
| **FIN-14** | **Meta / Blue Owl *Hyperion*** SPV (Louisiana): **\$27.3B** notes, **6.581% coupon**, due 2049, 80/20 off-balance-sheet JV | `[MEASURED]` | II |
| **FIN-15** | **Moody's**: **\$662B** *uncommenced* leases (of \$969B total end-2025) = **~113%** of top-5 adjusted debt | `[EST.]` | II |
| **FIN-17** | **Nvidia–OpenAI**: defunct **\$100B** non-binding LOI restructured to **~\$30B equity stake**; **\$6.3B CoreWeave backstop** | `[MEASURED]` | II |
| **FIN-22** | Server useful lives stretched 5.5–6 yrs; **Amazon cut subset 6→5 yrs** (Jan 2025, **+\$1.4B** FY25 D&A) | `[MEASURED]` | III |
| **FIN-23** | **Bain (Sept 2026)**: **\$6T/yr *scenario-dependent required* revenue by 2031** *(formula: \$1.5T/yr CapEx ÷ 25% assumed CapEx/rev)* vs. \$1.2T–\$1.8T existing/proj. apps = **≥\$4.2T scenario gap** *(NOT a measured deficit)* | `[PROJ. / ASSUMPTION]` | III |
| **FIN-24** | **Moody's**: **~\$100B–\$130B** est. direct annualized AI revenue (2026; not audited GAAP) | `[EST.]` | III |
| **IND-08/09** | **McKinsey**: **88%** enterprise adoption vs. **37–39%** reporting *any* EBIT impact (~6% ≥5% EBIT) | `[SURVEY EST.]` | III |
| **IND-29** | GPT-3.5-level inference API price fell **>280×** (\$20.00 → \$0.07/1M tokens, Nov 2022–Oct 2024) | `[MEASURED]` | III |
| **IND-30** | Open- vs. closed-weight gap narrowed to **3.3%** (Mar 2026); **US–China gap 2.7%** (Stanford AI Index 2026) | `[MEASURED]` | III |
| **IND-15** | Tight core demand: **1.4%** North America primary DC vacancy (**0.3%** NoVa); **~7.3%** Europe FLAP-D | `[EST.]` | III |
| **IND-27** | **Epoch AI**: pre-training compute for fixed LLM performance **halves ~every 8 months** (~3×/yr) | `[EST.]` | III |
| **IND-31** | Verified micro-productivity: **+14–15%** avg support resolution (**+34–35%** novices, Brynjolfsson et al., *QJE*) | `[MEASURED]` | III |
| **ECW-01/02** | **IEA** (*all data centres*): **~415 TWh (2024, ~1.5%)** → **~485 TWh (2025)** | `[EST.]` | IV |
| **ECW-03** | **IEA 2030**: **~945 TWh Base (~3%)**; **~670 Headwinds / ~800 High Eff. / >1,260 Lift-Off** | `[PROJ.]` | IV |
| **ECW-05** | **IEA water**: **~560B L (2023)** → **~1,200B L/yr (2030 Base)**; **~two-thirds indirect** (power gen) | `[EST. / PROJ.]` | IV |
| **ECW-10** | **Ireland (CSO, Jul 7, 2026)**: **7,663 GWh (23%)** metered electricity in 2025 vs. **28%** all households | `[MEASURED]` | IV |
| **ECW-08/09** | **PJM**: **\$28.92 → \$329.17/MW-day** cap (Dominion **\$444.26**); **\$9.33B** (25/26), **\$29.4B** (4 auctions, IMM) | `[MEASURED / EST.]` | IV |
| **ECW-19** | **Google Gemini telemetry (Aug 2025)**: median short text prompt **0.24 Wh / 0.26 mL direct (~5 drops)** | `[MEASURED]` | IV |
| **ECW-13/14** | **Google (Jun 30, 2026)**: **14.47 MMT** ambition-based (**+81% vs 2019**); **18.85 MMT** GHG Protocol; **14.7B withdrawn / 10.87B consumed** | `[MEASURED]` | IV |
| **ECW-15/16/17** | **MSFT (Jul 9, 2026)**: **~+58% vs 2020** (20.3–21.1 MMT); **Meta**: **0.14 L/kWh** WUE (790M gal excl. construction); **AWS**: **0.12 L/kWh** (no abs. vol.) | `[MEASURED]` | IV |
| **FIN-21/IND-21** | **Johor, Malaysia**: **3.0–5.7+ GW** pipeline; zero power subsidies, **RM5.33/m³** bulk water tariff | `[EST. / LAW]` | IV |
| **SC-17/18** | **Intel Magdeburg cancelled** (Jul 24, 2025; €30B / ~€10B aid forfeited); **ECA**: **11.7%** EU 2030 chip share vs. 20% | `[MEASURED / PROJ.]` | V |
| **IND-18/19** | **China**: **>2,450 EFLOPS** (Q3 2026) vs. **~36.8% utilization** (3.8B supplied vs. 1.4B used) | `[MEASURED / EST.]` | V |
| **IND-22/SC-16/SC-22/FIN-11** | **IndiaAI**: **₹10,372 cr, >38,000 GPUs**; **TSMC AZ**: **\$265B** (67k US talent gap); **IMF Oct 2026 downside**: **-1.1% global / -1.8% US GDP (2028)** | `[MEASURED / PROJ. / SCENARIO]` | V |
| **CTX-01/02/03** | **Science Context**: **AlphaFold2** (2024 Nobel Chemistry), **GenCast** (*Nature*, Dec 2024), **GNoME** (*Nature*, Nov 2023, 2.2M predicted) | `[MEASURED]` | III |
| **CTX-04/05/06/07/08/09** | **Global Local-Rule Cases**: **Finland Espoo** (~40% district heat target), **Chile Cerrillos** (Feb 2024 court annulment), **Uruguay Canelones**, **Mexico Querétaro**, **Spain Aragón**, **Kenya Olkaria** (\$1B announced, *later facing grid-capacity/timeline hurdles*) | `[MEASURED / PROJ.]` | IV |
