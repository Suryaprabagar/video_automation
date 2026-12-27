# 16 — PRODUCTION PIPELINE & TECHNICAL ARCHITECTURE
## *THE AI GOLD RUSH: WHO PAYS FOR THE FUTURE?*
**Environment Audited:** Windows (PowerShell 5.1) | **Date:** December 27, 2026

---

## 1. Windows Environment & Tool Assessment

| Component | Detected Status (Live Check) | Assessment & Action Required |
| :--- | :--- | :--- |
| **Node.js / npm** | **INSTALLED** (`node v20.20.0`, `npm 10.8.2`) | **Ready for Remotion!** Node 20 LTS supports Remotion 4.x cleanly without upgrading. |
| **Python** | **INSTALLED** (`Python 3.12.0`) | Ready for CSV validation, manifest generation, batch FFmpeg orchestration, and PDB/science asset prep. |
| **pnpm** | `NOT_INSTALLED` | Optional — standard `npm` works fine (avoid mixing lockfiles). |
| **FFmpeg / ffprobe** | **`NOT_INSTALLED`** | **Install required before assembly.** Remotion bundles its own Chromium/ffmpeg for template rendering, *but* system `ffmpeg`/`ffprobe` are essential for Ken Burns batch encoding, loudness normalization (`-14 LUFS`), muxing, and final QC. Install via `winget install Gyan.FFmpeg` (free, open-source). |
| **DaVinci Resolve (Free)** | **`NOT_INSTALLED`** | Recommended *optional* finishing workstation (Timeline polish, Color Management, Fairlight `-14 LUFS` audio mix, subtitle burn-in). Free tier supports `3840×2160` @ `24 fps` effortlessly. Alternatively, **pure Remotion + FFmpeg** handles 100% automated assembly with zero GUI needed! |
| **Hardware (CPU/RAM/GPU/Disk)** | **UNVERIFIED (sandbox blocked CIM query)** | Run outside sandbox before committing to 4K local renders: `Get-CimInstance Win32_Processor; Get-CimInstance Win32_VideoController; (Get-CimInstance Win32_ComputerSystem).TotalPhysicalMemory/1GB; Get-PSDrive D`. |

### Heavy Local AI Models Decision
**Avoid heavy local AI video/image models (Flux/SDXL/Wan/Hunyuan locally).** On typical Windows laptops/desktops without 24 GB+ VRAM, local video generation is painfully slow and inconsistent. With **`56` vector shots**, **`9` reused motifs**, **`9` stock shots**, and only **`38` stills + `8` short video clips**, cloud-based or stock sourcing is drastically faster, sharper, and keeps disk/GPU demands minimal. Local rendering focuses strictly on crisp **2D Remotion React graphics + FFmpeg 4K assembly**, which runs comfortably even on modest CPU/16 GB RAM machines (using `1080p` proxies during drafts, `4K` overnight/single-pass final render!).

---

## 2. Standardised Workspace Folder Structure

*(Do not create heavy media folders until Phase 3 generation begins; structure below is ready to initialize.)*

```text
video_automation/
├── 00_docs/                    # Approved Phase 1–3 docs (current 01..17 files stay cleanly at root or symlinked)
├── 01_remotion/                # Code-driven motion graphics app (Node 20 + TypeScript + Remotion)
│   ├── src/templates/          # 8 reusable vector templates (TPL-*.tsx)
│   ├── src/data/               # JSON data generated automatically from 02_CLAIM_LEDGER.csv!
│   └── public/fonts/           # Inter Display, IBM Plex Sans, IBM Plex Mono (SIL OFL — free!)
├── 02_assets/
│   ├── ai_stills/              # 38 text-free 16:9 4K PNG masters (SH-xxx_sc-xx_still_4k.png)
│   ├── ai_video/               # 8 selective 24fps MP4 clips (SH-xxx_sc-xx_motion_24fps.mp4)
│   ├── stock/                  # 9 cleared press/CC/licensed clips & archival TIFFs
│   ├── audio_vo/               # Human VO stems (48 kHz / 24-bit WAV, mono) + temp animatic TTS
│   ├── audio_music/            # Licensed chamber cello / felt piano / synth stems (WAV)
│   └── audio_sfx/              # Industrial foley: 55Hz hum, server air, coolant, droplets, wind
├── 03_proxies/                 # Lightweight 1280×720 H.264 proxies for snappy draft previews
├── 04_renders/
│   ├── graphics/               # 56 rendered template clips (ProRes 422 HQ / H.264 high-bitrate)
│   ├── stills_motion/          # 38 Ken Burns MP4s rendered via FFmpeg zoompan/Remotion
│   ├── reused/                 # 9 regraded/retrimmed motif callbacks
│   ├── pilot_60s/              # First milestone output: pilot_00-00_to_01-00_v1.mp4
│   └── master/                 # Final 14:00 master export + SRT captions + QC reports
└── 05_scripts/                 # Python automation (ledger→JSON sync, FFmpeg Ken Burns, QC checks)
```

---

## 3. Technical Formats, Naming & Colour Management

- **Master Delivery Spec:** **`3840×2160` (UHD 4K), `16:9`, `24.000 fps` progressive, Square Pixels (1.0), Rec.709 (Gamma 2.4 / BT.709 colour tags)**.
- **Draft / Pilot Review Spec:** `1920×1080`, `24 fps`, H.264 (`crf 20`, `yuv420p`), fast web-playable review builds.
- **Master Intermediate Codec:** Apple ProRes 422 HQ (`.mov`) *if disk space ≥120 GB free* — otherwise high-bitrate H.264/H.265 (`crf 16`, `yuv420p`, `keyint=24`) to save disk space.
- **Still Image Masters:** `PNG` (`3840×2160` minimum, sRGB IEC61966-2.1, lossless). Archival TIFFs kept untouched inside `02_assets/stock/`.
- **Naming Convention (matches `11_ASSET_MANIFEST.csv`):**
  - `SH-###_SC-##_<type_tag>.<ext>` (e.g., `sh-003_sc-01_motion_24fps.mp4`, `sh-005_sc-01_tpl_bar_chart.mp4`).
  - Version suffixes for revisions: `_v1`, `_v2` (never overwrite an approved master!).
- **Colour Management Pipe:**
  1. Keep all generated stills/clips **neutral, flat, zero baked LUT**.
  2. Convert all incoming Rec.709/sRGB assets into a single shared look via **one subtle filmic LUT** + **`2–3%` 35mm fine grain overlay** (`ffmpeg noise=alls=6:allf=t+u` or Resolve film grain) *excluding* crisp vector motion graphics (`IN_HOUSE_VECTOR`) so typography stays razor sharp!
  3. Lock Void Slate canvas strictly to `#0B0F14` (Rec.709 legal/full range checked so blacks don't crush or milky-lift on YouTube/Vimeo players).

---

## 4. Audio Engineering Pipeline

- **Recording / Master Stems:** `48 kHz`, `24-bit`, uncompressed `WAV` (mono VO, stereo music & ambient beds).
- **Target Loudness:** **`-14.0 LUFS` integrated** (YouTube/web documentary standard) with **`-1.0 dBTP` true peak ceiling** — enforced automatically via FFmpeg two-pass `loudnorm` filter!
- **Stem Hierarchy & Ducking:**
  - **Voiceover (Narration):** `-16 to -14 LUFS` nominal, gentle high-pass (`80 Hz`), light compression (`2.5:1`), zero heavy boom.
  - **Music Score:** Ducked **`-12 to -16 dB`** beneath spoken narration, rising smoothly during graphic breathing holds and `SH-072`'s intentional 2-second silence!
  - **Ambient / Foley SFX:** `-24 to -30 dB` underneath VO; crisp short accents (`keystroke`, `ledger sweep`, `droplet`, `meter tick`) subtly panned and EQ-cleared around `1–4 kHz` voice presence.
- **Accessibility:** Generate synchronized **English SRT / WebVTT** captions straight from `06_SCREENPLAY_V1.md` timecodes.

---

## 5. Automation Flow (Single Source of Truth!)

```mermaid
flowchart LR
    A["02_CLAIM_LEDGER.csv<br/>(117 audited claims)"] --> B["Python Sync Script<br/>ledger_to_json.py"]
    B --> C["Remotion Templates<br/>(8 reusable TSX files)"]
    D["07_STORYBOARD.csv<br/>(120 shots, 840s)"] --> E["FFmpeg Assembly Script<br/>(Ken Burns + Motif Reuse)"]
    C --> F["56 Rendered Vector Clips"]
    G["38 Stills + 8 AI Videos +<br/>9 Stock Clips"] --> E
    F --> H["Final Timeline + Audio Mix<br/>(FFmpeg or DaVinci Resolve Free)"]
    E --> H
    H --> I["Automated QC Pass<br/>(840s, -14 LUFS, SRT, 0 drops)"]
```

**Why this beats editing manually:** If Amazon, Alphabet, or Meta's **FY2026 10-K actuals** land in Q1 2027, we edit **one row in `02_CLAIM_LEDGER.csv`**, re-run `ledger_to_json.py`, and Remotion re-renders the exact affected chart clips automatically — **zero manual After Effects keyframe hunting!**
