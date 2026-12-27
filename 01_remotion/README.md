# 01_remotion — Lightweight Motion-Graphics Workspace
**Tuned for:** AMD Ryzen 3 7320U (4C/8T) · 8 GB RAM (`~7.24 GB` usable) · Integrated AMD Radeon (512 MB, no CUDA) · Windows 11 Home 25H2 · `D:\` ~70.6 GB free.

## Status
**SCAFFOLD ONLY — No packages installed yet.** Awaiting user approval to run `npm install` and optionally install `FFmpeg`.

## Hardware Guardrails
- Always develop and preview at **`1280×720 @ 24 fps`** (upgrade to `1920×1080` for pilot/master review).
- Skip 4K rendering on this laptop; reserve 4K exports for a higher-RAM/desktop machine if needed later.
- Keep **`concurrency = 1`**, **`videoImageFormat = "jpeg"`**, **`codec = "h264"`**, **`yuv420p`**.
- Pure SVG, CSS transforms, opacity, and tabular fonts only — **no WebGL / Three.js / heavy SVG blur / `backdrop-filter: blur()`**.
- Close background browser tabs before rendering (keep `≥3.5 GB` RAM free if possible).
- Render per shot or per scene (20–45s), never one continuous 14-minute browser session.

## Planned First Commands (After User Approval)
```powershell
cd "d:\surya\My projects\Git projects\video_automation\01_remotion"
npm install
npm run typecheck
npm run studio
```
Optional system tool (recommended for audio `-14 LUFS` norm & final concat):
```powershell
winget install Gyan.FFmpeg
```
