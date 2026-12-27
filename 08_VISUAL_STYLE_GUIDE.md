# 08 — VISUAL STYLE GUIDE
## *THE AI GOLD RUSH: WHO PAYS FOR THE FUTURE?*
**Format:** 16:9 UHD 4K (3840×2160), 24 fps | **Runtime Target:** ~14:00 | **Aesthetic Benchmark:** Premium global investigative documentary (editorial restraint, architectural precision, tactile industrial realism).

---

## 1. Documentary Colour Palette

The visual identity contrasts **cold, hyper-engineered digital infrastructure** against **warm human/physical reality** (copper, desert earth, dusk substations, municipal water) — subtly shifting temperature as the story moves from finance to physical cost.

| Role | Name | HEX | Usage |
| :--- | :--- | :---: | :--- |
| **Primary Dark Base** | Void Slate | `#0B0F14` | Data-graphic backgrounds, negative space, title cards |
| **Secondary Neutral** | Rack Steel | `#1C2632` | Subtle gridlines, lower-third plates, UI frames |
| **Primary Light Text** | Archival Chalk | `#F2EFE9` | Main narration subtitles, headlines, clean data labels |
| **Muted Metadata** | Lead Grey | `#8A95A5` | Source citations, dates, measurement periods, footnotes |
| **Accent 1 — Compute / Capital** | Liquid Cobalt | `#2F8CFF` | Fibre optics, cooling loops, capital flows, clean baseline series |
| **Accent 2 — Power / Warning** | Substation Amber | `#E89B2D` | Electricity strain, debt overhang, capacity spikes, `[PROJ.]` callouts |
| **Accent 3 — Risk / Water Stress** | Oxide Terracotta | `#C94A38` | Deficit/shortfall indicators (Bain \$4.2T gap, drought alerts, cancellations) |
| **Accent 4 — Efficiency / Clean** | Geothermal Teal | `#2CA89D` | PUE/WUE gains, district heat recovery, geothermal/renewable counterpoint |

**Act Colour Progression:**
- **Act I (Picks & Shovels):** Cool Void Slate + Liquid Cobalt + metallic cleanroom whites.
- **Act II (Financial Plumbing):** Deep charcoal + Substation Amber ledgers + stark Chalk typography.
- **Act III (Revenue Chasm & Steel-Man):** Split balance — Oxide Terracotta gap shifting into Geothermal Teal optimism.
- **Act IV (Power, Heat & Water):** High-contrast warm exterior dusk/drought earth vs. cold interior server blue.
- **Act V (Sovereign Gamble & Invoice):** Desaturated architectural concrete, soft steel-blue dawn, quiet Chalk end-cards.

---

## 2. Cinematography & Camera Language

- **Framing Discipline:** Architectural symmetry (one-point perspective down server aisles, wafer cleanrooms, substation corridors) juxtaposed with wide environmental aerials showing massive rectangular campuses dropped into human landscapes (farmland, desert, coastline, dense suburbs).
- **Lens Feel:** 24mm/35mm wide observational for scale; 50mm/85mm shallow depth-of-field for tactile macro details (liquid-cooling manifolds, silicon wafer reflections, copper busbars, electricity meters, cracked dry soil).
- **Camera Movement:** **Deliberate, unhurried, motorized stillness.** Slow dolly push-ins (1–2% scale/sec), gentle vertical crane reveals, locked-off tripod observations (4–7s holds). **Never** use chaotic handheld whip-pans, shaky action cuts, or hyperactive YouTube zooms.
- **Rule of Scale:** Whenever showing a massive metric (e.g., 132 kW rack, 10 GW corridor, \$265B site), anchor the frame with a *human scale cue* — a technician silhouette, road lane, residential roofline, or shipping container.

---

## 3. Lighting & Atmosphere

- **Interiors (Data Centres, Fabs, Control Rooms):** Motivated, practical cool lighting (4800–6500K LED strips, cobalt rack indicators, amber cleanroom photolithography rooms at ~2000K for TSMC/EUV sequences!). Clean haze only where physically motivated (vent steam, evaporative cooling mist).
- **Exteriors (Grids, Towns, Aquifers, Construction):** Golden hour, blue hour, or overcast documentary daylight — *never* hyper-saturated teal-and-orange blockbuster grading. Let arid landscapes look authentically dusty and pale.
- **Contrast Ratio:** Moderate filmic roll-off; avoid crushed pure blacks in footage (preserve `#0B0F14` strictly for motion-graphics canvases).

---

## 4. Typography System

- **Display / Headlines / Big Numbers:** *Inter Display* or *IBM Plex Sans* (Bold/SemiBold, tight tracking `-0.02em`, tabular lining numerals `font-variant-numeric: tabular-nums` so numbers align crisply during animated counters).
- **Editorial Subheads & Lower-Thirds:** *IBM Plex Sans* (Regular/Medium, generous line-height `1.35`).
- **Source Lines, Claim IDs & Classification Badges:** *IBM Plex Mono* (Medium, uppercase, tracking `+0.06em`, minimum legible size 22px at 1080p / 44px at 4K).
- **Mandatory Epistemic Pill Badges** (top-right corner of every data graphic):
  - `[MEASURED]` — Solid Chalk outline / muted blue-grey fill
  - `[EST.]` — Subtle Cobalt outline
  - `[PROJ.]` / `[GUIDE]` — Substation Amber outline
  - `[SCENARIO]` — Oxide Terracotta outline
  - `[CAVEAT]` — Split Amber pill directly beneath any figure requiring scope framing (e.g., *All DCs, not AI-only*).

---

## 5. Motion Graphics Language

- **Philosophy:** *Investigative broadsheet meets Bloomberg/Financial Times minimalism.* Flat, crisp 2D vector clarity over `#0B0F14` or subtly blurred live footage — **zero spinning 3D glowing brains, zero Matrix falling code, zero neon holograms.**
- **Signature Visual Motifs:**
  1. **The Invoice Strip:** A slim persistent horizontal ledger bar that periodically tracks the four accumulating bills (*Debt / Leases*, *Grid & Ratepayers*, *Water*, *Tax Subsidies*) as acts progress.
  2. **Global Supply-Chain Map:** Desaturated dark-slate flat projection (`Natural Earth` style — **never centered solely on one hemisphere**; subtly pans left-to-right across Europe → East Asia → North America → Southeast/South Asia → Middle East/Africa → Latin America).
  3. **Paired Scale Comparisons:** Clean side-by-side proportional bars (e.g., `10 kW vs 132 kW`, `\$100–130B est. vs \$6T needed`, `415 → 485 → 945 TWh`, `23% DCs vs 28% households`).
  4. **Document Highlight Reveals:** Authentic typography recreation of filing excerpts (BIS Bulletin No. 120, SEC 10-K lines, ECA Special Report) using gentle 2-second Amber highlight sweeps — *never fabricating fake PDF stamps*.

---

## 6. Transitions & Pacing

- **Cut Rhythm:** Average shot duration **5.5–7.5 seconds** (4s minimum for kinetic industrial montages; up to 9–10s for contemplative aerial reveals and key graphic holds).
- **Allowed Transitions:**
  - **Hard straight cuts** (85% of film) motivated by sound bridges (L-cuts / J-cuts).
  - **Audio-driven match cuts** (e.g., cooling pump pulse → heartbeat-like substation hum; circular wafer → circular globe; bond ticker line → transmission wire).
  - **Slow 0.5–0.8s dip-to-Void-Slate** *only* between major Acts (4 times total).
- **Forbidden Transitions:** Glitch wipes, light leaks, zoom swooshes, cheesy page curls.

---

## 7. Sound Identity

- **Acoustic Signature:** Grounded, tactile industrial sound design rather than booming trailer brass:
  - *Infrastructure:* Low sub-bass transformer hum (50/60 Hz gentle bed), pressurized liquid-cooling flow, quiet cleanroom air-handling hiss, distant server fan wash.
  - *Finance:* Crisp restrained mechanical clicks, subtle muted paper/ledger sweep, low pulse percussion.
  - *Landscape & Water:* Natural wind over desert concrete, dry gravel footsteps, slow water drip / cooling tower cascade, distant birds or civic ambience.
- **Musical Score:** Minimalist modern chamber + analog synth hybrid (think restrained cello/viola ostinato + felt piano + pulsing sub-synth). Sparse, leaving generous space for narration clarity (`-14 LUFS` integrated loudness target; music ducked `-12 to -16 dB` under voiceover).
- **Narration Voice:** Measured, calm, authoritative, globally neutral English delivery (**130–140 words/min**), zero theatrical outrage or breathless hype.

---

## 8. Visual Consistency Rules (AI-Generated vs. Archival / Real Assets)

1. **Photorealism & Disclosure Integrity:** Any AI-generated **illustrative B-roll** must represent *generic archetypes* (e.g., "generic modern server aisle," "overhead substation grid") — **never** generate deepfake likenesses of real CEOs, politicians, protesters, or fake news broadcasts, and **never** misrepresent synthetic footage as an actual dated news event. Label illustrative sequences discreetly if broadcast policy requires.
2. **Global Architectural Diversity:** Vary climates, skies, vegetation, street markings, and terrain authentically across Europe, East Asia, Southeast Asia, South Asia, Middle East, Africa, Latin America, and North America.
3. **No Text Inside Generative Prompts:** Never ask image/video generators to render statistics, labels, company logos, or signs (they hallucinate glyphs). Keep generated frames **clean and text-free**; composite **all** numbers, logos, maps, and citations in post-production vector graphics.
4. **Uniform Aspect & Color Pipe:** Generate/source all shots in native **16:9**, neutral exposure, zero baked-in LUTs or heavy cinematic flares, then grade consistently under one shared filmic LUT + subtle fine 35mm grain (`2–3%`) in assembly.
