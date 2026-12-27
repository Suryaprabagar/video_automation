# 05 — STAGE A PILOT ANIMATIC RENDER REPORT
## *THE AI GOLD RUSH: WHO PAYS FOR THE FUTURE?*
**Rendered:** December 27, 2026 | **Hardware:** AMD Ryzen 3 7320U (4C/8T) · 8 GB RAM (`7.24 GB` usable) · Integrated Radeon (512 MB, no CUDA) · Windows 11 Home 25H2  
**Approved References Untouched:** `06_SCREENPLAY_V1.md`, `07_STORYBOARD.csv`, `08_VISUAL_STYLE_GUIDE.md`, `15_MOTION_GRAPHICS_SPEC.md`, `17_PILOT_ASSEMBLY_PLAN.md`

---

## 1. Deliverables Produced
- **Video Output:** [ai_gold_rush_pilot_animatic.mp4](file:///d:/surya/My%20projects/Git%20projects/video_automation/04_PREVIEWS/ai_gold_rush_pilot_animatic.mp4) (`3,754,367 bytes` / `~3.58 MB`)
- **QA Keyframes:** `04_PREVIEWS/_qa_frames/` (`f08_title.png`, `f27_barchart_v2.png`, `f40_map.png`, `f53_cleanroom_v2.png`, `f58_mirror.png`)
- **Modular Remotion Source (`01_remotion/src/`):**
  - [src/data/pilotData.ts](file:///d:/surya/My%20projects/Git%20projects/video_automation/01_remotion/src/data/pilotData.ts) — Editable timing, narration, SFX cues, claim IDs & `RACK_POWER_CHART` data
  - [src/components/EpistemicPill.tsx](file:///d:/surya/My%20projects/Git%20projects/video_automation/01_remotion/src/components/EpistemicPill.tsx) — Mandatory epistemic badges
  - [src/components/AnimaticChrome.tsx](file:///d:/surya/My%20projects/Git%20projects/video_automation/01_remotion/src/components/AnimaticChrome.tsx) — High-contrast HUD pills + `[TEMP VO GUIDE]` strip
  - [src/components/PlaceholderPlate.tsx](file:///d:/surya/My%20projects/Git%20projects/video_automation/01_remotion/src/components/PlaceholderPlate.tsx) — Lightweight SVG/CSS architectural placeholders + Ken Burns motion
  - [src/templates/TitleCardTemplate.tsx](file:///d:/surya/My%20projects/Git%20projects/video_automation/01_remotion/src/templates/TitleCardTemplate.tsx) — Reusable `TPL-TITLE-CARD` (`SH-001` cursor, `SH-002` main title)
  - [src/templates/BarChartTemplate.tsx](file:///d:/surya/My%20projects/Git%20projects/video_automation/01_remotion/src/templates/BarChartTemplate.tsx) — Reusable `TPL-BAR-CHART` (`SH-005`: `IND-12` vs `IND-13`)
  - [src/templates/WorldMapTemplate.tsx](file:///d:/surya/My%20projects/Git%20projects/video_automation/01_remotion/src/templates/WorldMapTemplate.tsx) — Reusable `TPL-MAP-GLOBAL` (`SH-007` flat Europe gate zoom)
  - [src/compositions/PilotAnimatic.tsx](file:///d:/surya/My%20projects/Git%20projects/video_automation/01_remotion/src/compositions/PilotAnimatic.tsx) — Master 1,440-frame sequence + audio + 1s tail fade
  - [src/Root.tsx](file:///d:/surya/My%20projects/Git%20projects/video_automation/01_remotion/src/Root.tsx) — Registers `ScaffoldCheck` + `PilotAnimatic`
- **Procedural Sound Placeholder Stem:** `01_remotion/public/audio/pilot_soundbed_60s.wav` (`60.000s`, `48 kHz`, 16-bit stereo, peak `-3.1 dBFS` — keystroke, room air, 55 Hz hum, server wash + 1.2 Hz pump, D2/A2 cello drone, bar tick, coolant wash, map sweep, breeze, cleanroom hiss/pneumatic click, piano pulse, subtle VO start cues).

---

## 2. Stream, Timing & Integrity Validation (`ffprobe` + `ffmpeg`)

| Check | Result | Status |
| :--- | :--- | :---: |
| **Video Codec / Profile** | `h264` (High, profile `100`) | **PASS** |
| **Resolution / FPS** | `1280×720` (`--scale=0.6666667` from `1920×1080` base) · **`24/1 fps`** | **PASS** |
| **Video Duration / Frames** | **`60.000000 s`** · **`1,440` exact frames** (`0` missing) | **PASS** |
| **Audio Stream** | **`aac`**, `48,000 Hz`, `2` channels (stereo), `60.053s` container pad | **PASS** |
| **File Size / Bitrate** | `3,754,367 bytes` (`~3.58 MB`) · `~500 kbps` total | **PASS** |
| **Silence Check (`-50dB`, ≥1.5s)** | **0 unintended blank audio gaps** | **PASS** |
| **TypeScript Check (`tsc --noEmit`)** | **0 errors** | **PASS** |
| **Shot Continuity (`SH-001`–`SH-010`)** | `120+144+168+144+144+120+168+168+192+72 = 1,440` frames (`00:00–01:00.000`, `SH-010` trimmed to `3s` per `17_PILOT_ASSEMBLY_PLAN.md`) | **PASS** |
| **Approved Stats & Claim IDs** | `IND-12` (`~9–11 kW` `[EST.]`), `IND-13` (`120–132 kW` nominal, up to `192 kW` peak `[MEASURED SPEC]`), `SC-02` (`ASML`) | **PASS** |
| **Temporary VO** | Built-in `[TEMP VO GUIDE]` caption + cue blips *(Windows SAPI voices were unavailable inside sandbox; no external TTS installed)* | **PASS** |

---

## 3. Pixel Format & Colour-Range Inspection (Documented Decision)

Inspection via Remotion's bundled `ffprobe.exe`:
```text
pix_fmt=yuvj420p
color_range=pc          # Full range (0–255)
color_space=bt470bg     # Legacy SD matrix tag
color_transfer=unknown
color_primaries=unknown
```
- **Why this happens:** `01_remotion/remotion.config.ts` uses `videoImageFormat: "jpeg"` to save RAM/disk on this 8 GB laptop. Headless Chromium emits full-range JPEGs (`yuvj420p / pc`), and Remotion's slim FFmpeg tags them `bt470bg` without explicit BT.709 signaling.
- **Playback behaviour:** Plays normally in modern desktop browsers, VLC, and YouTube transcoders, though strict TV/broadcast players may slightly shift `#0B0F14` Void Slate blacks or `#2F8CFF` Cobalt saturation.
- **Decision (No Silent Style Change):**
  - **Stage A/Draft Animatics (this laptop):** **KEEP `jpeg` / `yuvj420p`** for speed and low memory overhead.
  - **Final Production Delivery Master (Phase 4):** Switch to **`videoImageFormat: "png"` + `--pixel-format=yuv420p` (`tv` limited range `16–235`) + explicit `bt709` color primaries/transfer/matrix tags** (via portable FFmpeg or Remotion's colour-space config) so `#0B0F14` Void Slate matches `08_VISUAL_STYLE_GUIDE.md` identically across all broadcast/web players.

---

## 4. Visual QA Fixes Applied Before Finalizing
Inspection of extracted keyframes caught two subtle defects on the first render pass — both fixed and re-verified on `v2` keyframes:
1. **`SH-005` (`BarChartTemplate.tsx`):** Added `width: 440, flexShrink: 0, boxSizing: "border-box"` on the label column and removed extra `marginLeft: 30` so **both `~9–11 kW` and `120–132 kW` bars align to the exact pixel of the `0 kW` axis line** (`f27_barchart_v2.png` confirmed pixel-clean).
2. **`SH-009` (`AnimaticChrome.tsx`):** Wrapped the top HUD chips in subtle `rgba(11, 15, 20, 0.72)` pills so shot IDs and timecodes remain razor-sharp over the bright `#DCE3EC` cleanroom placeholder (`f53_cleanroom_v2.png` confirmed clean).

---

## 5. Performance & Resource Telemetry
- **Render Command:** `npx remotion render src/index.ts PilotAnimatic "../04_PREVIEWS/ai_gold_rush_pilot_animatic.mp4" --scale=0.6666667 --fps=24 --concurrency=1 --crf=22` (temp dir kept on `D:\`)
- **Total Wall Time (v2):** **`182.99 s`** (`3m 03s`) — ~`12–14 fps` average render speed on CPU (`concurrency=1`), zero crashes or warnings.
- **RAM After Render:** `1.99 GB` free / `7.24 GB` usable (`72%` system load).
- **Disk (`D:\` Free Remaining):** **`70.15 GB` / `100 GB`** (`_tmp` removed cleanly).
- **Software Installed / Paid Credits Used:** **None.**

---

## 6. Recommended Next Milestone
1. Review [ai_gold_rush_pilot_animatic.mp4](file:///d:/surya/My%20projects/Git%20projects/video_automation/04_PREVIEWS/ai_gold_rush_pilot_animatic.mp4) for opening pacing, title typography, `10 kW vs 132 kW` bar readability, and audio feel.
2. When approved for **Stage B (Polished 60s Pilot)**, swap placeholder plates with **4 generated stills** (`IMG-01..04`), **2 short motion clips** (`V-01`, `V-02`), **1 press/stock cleanroom clip** (`SH-009`), and a real **human VO recording** (`48 kHz / 24-bit WAV`), mixed to **`-14.0 LUFS`**.
