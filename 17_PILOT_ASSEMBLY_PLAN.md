# 17 — 60-SECOND PILOT ASSEMBLY PLAN
## *THE AI GOLD RUSH: WHO PAYS FOR THE FUTURE?*
**Pilot Window:** **`00:00–01:00` (`60.0s` exact)** | **Goal:** Prove cinematic look, Remotion vector crispness, narration pacing, colour grade, and sound identity **before** scaling to the remaining 13 minutes!  
**Zero Paid Spend Rule for Animatic:** First pilot assembly uses **in-house Remotion templates + placeholder stills / free test TTS** — spend \$0 on paid stock/AI generation until the 60s rhythm and design are approved!

---

## 1. Shot-by-Shot Pilot Manifest (`00:00–01:00`)

*(Note: `SH-010` spans `00:57–01:04` in the full film; the pilot exports a crisp **3-second trim of `SH-010`** ending gently on a 1.0s fade-to-Void-Slate at `01:00`!)*

| Pilot TC | Shot ID | Scene | Dur. | Asset Strategy | Required Asset / Template | Narration Line (Exact from `06_SCREENPLAY_V1.md`) | Audio / SFX / Transition |
| :---: | :---: | :---: | :---: | :--- | :--- | :--- | :--- |
| `00:00–00:05` | **`SH-001`** | `SC-01` | `5s` | `IN_HOUSE_VECTOR` | `TPL-TITLE-CARD` (blinking cursor on `#0B0F14`) | *(Silent opening breath)* | Near silence; crisp single keystroke at `00:02.0`; faint room air begins `00:03.5`. |
| `00:05–00:11` | **`SH-002`** | `SC-01` | `6s` | `SELECTIVE_AI_STILL + TPL` | Still #01 (`sh-002_sc-01_still_4k.png`) + `TPL-TITLE-CARD` overlay | *"Every prompt feels weightless. Instant. Almost free. It isn't."* | Hard cut from cursor on low 55 Hz transformer hum swell; Title Card fades in `00:06`, out `00:10.5`. |
| `00:11–00:18` | **`SH-003`** | `SC-01` | `7s` | `SELECTIVE_AI_VIDEO` *(Pilot hero test #1!)* | Video V-01 (`sh-003_sc-01_motion_24fps.mp4`) | *"Behind the screen sits concrete, cooling pipes, high-voltage substations, and the most complex supply chain ever built."* | Seamless match-cut continuing forward axis; distant server air-handling wash + subtle cooling pump pulse (`1.2 Hz`). |
| `00:18–00:24` | **`SH-004`** | `SC-01` | `6s` | `SELECTIVE_AI_STILL (Ken Burns)` | Still #02 (`sh-004_sc-01_still_4k.png`) | *"A typical server rack draws roughly ten kilowatts."* | Macro cut on restrained cello drone entry (`D1/A1`); subtle metallic rack hum. |
| `00:24–00:30` | **`SH-005`** | `SC-01` | `6s` | `IN_HOUSE_VECTOR` | `TPL-BAR-CHART` (`IND-12` vs `IND-13`: `9–11 kW` vs `120–132 kW`) | *"A modern liquid-cooled AI rack draws over a hundred and twenty."* | Crisp subtle vector tick as cobalt 132 kW bar draws right; `[MEASURED SPEC]` pill holds clean. |
| `00:30–00:35` | **`SH-006`** | `SC-01` | `5s` | `SELECTIVE_AI_VIDEO` *(Pilot hero test #2!)* | Video V-02 (`sh-006_sc-01_motion_24fps.mp4`) | *"Before AI proves what it can earn, a historic bill is already taking shape — across five continents."* | Soft fluid flow rush beneath narration; slight pause on `"five continents"`. |
| `00:35–00:42` | **`SH-007`** | `SC-02` | `7s` | `IN_HOUSE_VECTOR` | `TPL-MAP-GLOBAL` (Netherlands + Germany cobalt pulse) | *"Follow the machine backwards, and every road passes through a handful of irreplaceable gates."* | Gentle map-glide whoosh (ultra-restrained low-pass air sweep, NOT cheesy TV swoosh!). |
| `00:42–00:49` | **`SH-008`** | `SC-02` | `7s` | `SELECTIVE_AI_STILL (Ken Burns)` | Still #03 (`sh-008_sc-02_still_4k.png`) | *"Start in the Netherlands."* | Quiet European outdoor breeze; understated piano-pulse note enters gently. |
| `00:49–00:57` | **`SH-009`** | `SC-02` | `8s` | `LICENSED_STOCK` *(ASML Press / fallback still)* | `sh-009_sc-02_stock_4k.mp4` (`©ASML` if cleared!) | *"One company, ASML, builds every extreme ultraviolet lithography machine on Earth —"* | Cleanroom ventilation hiss + precision pneumatic click; subtle cello ostinato. |
| `00:57–01:00` | **`SH-010`** *(trim)* | `SC-02` | `3s` | `SELECTIVE_AI_STILL (Ken Burns)` | Still #04 (`sh-010_sc-02_still_4k.png`) | *"etching circuits measured in billionths of a meter..."* | Slow optical reflection shimmer; gentle 1.0s fade to Void Slate + tail reverb decay (`00:59–01:00`). |

---

## 2. Pilot Build Order (Two-Stage — Zero Waste)

### Stage A — **Zero-Cost Animatic** *(Before Any Paid Credits)*
1. Install free prerequisites: `winget install Gyan.FFmpeg` + download SIL OFL fonts (`Inter`, `IBM Plex Sans`, `IBM Plex Mono`).
2. Scaffold `01_remotion/` (`Node 20.20` + `npm 10.8`) and build just **3 templates first**: `TPL-TITLE-CARD` (`SH-001`/`002`), `TPL-BAR-CHART` (`SH-005`), and `TPL-MAP-GLOBAL` (`SH-007`).
3. Record **scratch narration** (either your own mic or free local/preview TTS) at ~135 WPM and drop against simple slate placeholder cards for the non-vector shots.
4. Watch at `1080p` — **lock timing, readability of `[MEASURED SPEC]` badge, and music pacing!**

### Stage B — **Polished 60-Second Hero Pilot** *(Minimum Spend Gate)*
Only **after Stage A timing passes**:
- Generate **4 stills** (`SH-002`, `SH-004`, `SH-008`, `SH-010`) — tiny fraction of full-film spend!
- Generate **2 short video clips** (`SH-003` 7s, `SH-006` 5s) — validates camera stillness & colour match!
- Clear **1 official press asset** (`SH-009` ASML media library — `©ASML` credit, or swap free illustrative fallback).
- Swap in final **human VO take** (`48 kHz / 24-bit WAV`), mix cello/synth/foley stems, normalize via FFmpeg `loudnorm` to **`-14.0 LUFS` / `-1.0 dBTP`**, and export `04_renders/pilot_60s/pilot_v1_1080p.mp4`!

---

## 3. Pilot Acceptance Checklist *(Gate to Full 14:00 Production)*
- [ ] **No AI Text Hallucinations:** Every single word/number on screen comes from Remotion vector layers.
- [ ] **Colour Continuity:** `#0B0F14` Void Slate, `#2F8CFF` Cobalt, and 5500K/6000K cleanroom whites sit seamlessly under one LUT.
- [ ] **Pacing & Silence:** Opening cursor (`5s`), title card (`6s`), and `10 kW vs 132 kW` chart (`6s`) all feel calm and readable on a phone screen *and* a 4K TV.
- [ ] **Audio Clarity:** Voiceover effortlessly intelligible over 55 Hz hum + cello (`music ducked -12 to -16 dB`); integrated loudness = **`-14.0 ± 0.5 LUFS`**.
- [ ] **Editorial Integrity:** `©ASML` attribution logged if press footage used; illustrative shots clearly feel architectural/archetypal (not deceptive fake news).
