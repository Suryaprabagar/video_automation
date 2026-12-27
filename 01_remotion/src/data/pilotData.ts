import { EpistemicBadge } from "../tokens";

export interface PilotShotSpec {
  id: string;
  sceneId: string;
  startSec: number;
  durationSec: number;
  startFrame: number;
  durationFrames: number;
  assetLabel: string;
  assetStrategy:
    | "IN_HOUSE_VECTOR"
    | "SELECTIVE_AI_STILL + TPL"
    | "SELECTIVE_AI_STILL (Ken Burns)"
    | "SELECTIVE_AI_VIDEO"
    | "LICENSED_STOCK";
  narration: string;
  sfxCue: string;
  claimIds: string[];
  badge?: EpistemicBadge;
}

export const PILOT_FPS = 24;
export const PILOT_TOTAL_FRAMES = 1440; // Exactly 60.000s @ 24 fps

/**
 * Single editable source of truth for Stage A Opening Pilot (SH-001 to SH-010 trimmed).
 * Exact timings and narration lines locked to 06_SCREENPLAY_V1.md, 07_STORYBOARD.csv,
 * and 17_PILOT_ASSEMBLY_PLAN.md (SH-010 trimmed to 3.0s -> 01:00.000).
 */
export const PILOT_SHOTS: PilotShotSpec[] = [
  {
    id: "SH-001",
    sceneId: "SC-01",
    startSec: 0,
    durationSec: 5,
    startFrame: 0,
    durationFrames: 120,
    assetLabel: "TPL-TITLE-CARD",
    assetStrategy: "IN_HOUSE_VECTOR",
    narration: "",
    sfxCue: "Keystroke 00:02.0 · Room air 00:03.5",
    claimIds: [],
  },
  {
    id: "SH-002",
    sceneId: "SC-01",
    startSec: 5,
    durationSec: 6,
    startFrame: 120,
    durationFrames: 144,
    assetLabel: "PLACEHOLDER · IMG-01 + TITLE",
    assetStrategy: "SELECTIVE_AI_STILL + TPL",
    narration: "Every prompt feels weightless. Instant. Almost free. It isn’t.",
    sfxCue: "55 Hz transformer hum swell",
    claimIds: [],
  },
  {
    id: "SH-003",
    sceneId: "SC-01",
    startSec: 11,
    durationSec: 7,
    startFrame: 264,
    durationFrames: 168,
    assetLabel: "PLACEHOLDER · VIDEO V-01",
    assetStrategy: "SELECTIVE_AI_VIDEO",
    narration:
      "Behind the screen sits concrete, cooling pipes, high-voltage substations, and the most complex supply chain ever built.",
    sfxCue: "Server air wash · 1.2 Hz pump pulse",
    claimIds: [],
  },
  {
    id: "SH-004",
    sceneId: "SC-01",
    startSec: 18,
    durationSec: 6,
    startFrame: 432,
    durationFrames: 144,
    assetLabel: "PLACEHOLDER · IMG-02 (KEN BURNS)",
    assetStrategy: "SELECTIVE_AI_STILL (Ken Burns)",
    narration: "A typical server rack draws roughly ten kilowatts.",
    sfxCue: "Cello drone D2/A2 enters",
    claimIds: ["IND-12"],
    badge: "EST.",
  },
  {
    id: "SH-005",
    sceneId: "SC-01",
    startSec: 24,
    durationSec: 6,
    startFrame: 576,
    durationFrames: 144,
    assetLabel: "TPL-BAR-CHART",
    assetStrategy: "IN_HOUSE_VECTOR",
    narration: "A modern liquid-cooled AI rack draws over a hundred and twenty.",
    sfxCue: "Vector bar tick 00:24.8",
    claimIds: ["IND-12", "IND-13"],
    badge: "MEASURED SPEC",
  },
  {
    id: "SH-006",
    sceneId: "SC-01",
    startSec: 30,
    durationSec: 5,
    startFrame: 720,
    durationFrames: 120,
    assetLabel: "PLACEHOLDER · VIDEO V-02",
    assetStrategy: "SELECTIVE_AI_VIDEO",
    narration:
      "Before AI proves what it can earn, a historic bill is already taking shape — across five continents.",
    sfxCue: "Fluid coolant flow wash",
    claimIds: [],
  },
  {
    id: "SH-007",
    sceneId: "SC-02",
    startSec: 35,
    durationSec: 7,
    startFrame: 840,
    durationFrames: 168,
    assetLabel: "TPL-MAP-GLOBAL",
    assetStrategy: "IN_HOUSE_VECTOR",
    narration:
      "Follow the machine backwards, and every road passes through a handful of irreplaceable gates.",
    sfxCue: "Low-pass map air sweep",
    claimIds: [],
  },
  {
    id: "SH-008",
    sceneId: "SC-02",
    startSec: 42,
    durationSec: 7,
    startFrame: 1008,
    durationFrames: 168,
    assetLabel: "PLACEHOLDER · IMG-03 (KEN BURNS)",
    assetStrategy: "SELECTIVE_AI_STILL (Ken Burns)",
    narration: "Start in the Netherlands.",
    sfxCue: "Outdoor breeze · Felt piano pulse",
    claimIds: [],
  },
  {
    id: "SH-009",
    sceneId: "SC-02",
    startSec: 49,
    durationSec: 8,
    startFrame: 1176,
    durationFrames: 192,
    assetLabel: "PLACEHOLDER · STOCK ©ASML",
    assetStrategy: "LICENSED_STOCK",
    narration:
      "One company, ASML, builds every extreme ultraviolet lithography machine on Earth —",
    sfxCue: "Cleanroom hiss · Pneumatic click",
    claimIds: ["SC-02"],
    badge: "MEASURED",
  },
  {
    id: "SH-010",
    sceneId: "SC-02",
    startSec: 57,
    durationSec: 3,
    startFrame: 1368,
    durationFrames: 72,
    assetLabel: "PLACEHOLDER · IMG-04 (3s PILOT TRIM)",
    assetStrategy: "SELECTIVE_AI_STILL (Ken Burns)",
    narration: "etching circuits measured in billionths of a meter...",
    sfxCue: "Optical shimmer · 1s tail fade",
    claimIds: ["SC-02"],
    badge: "MEASURED",
  },
];

/** Exact approved data bound to SH-005 (TPL-BAR-CHART) from 02_CLAIM_LEDGER.csv */
export const RACK_POWER_CHART = {
  overline: "SC-01 · PHYSICAL INFRASTRUCTURE · RACK POWER DENSITY",
  title: "Power Draw per Single Server Cabinet",
  unit: "kW",
  bars: [
    {
      label: "Typical Global Server Rack",
      sublabel: "2026 global modal rack density (Uptime Institute)",
      value: 10,
      displayValue: "~9–11 kW",
      color: "#8A95A5",
      badge: "EST." as EpistemicBadge,
      claimId: "IND-12",
    },
    {
      label: "AI Liquid-Cooled Rack",
      sublabel: "NVIDIA GB200 NVL72 nominal TDP · up to 192 kW peak EDPp",
      value: 132,
      displayValue: "120–132 kW",
      color: "#2F8CFF",
      badge: "MEASURED SPEC" as EpistemicBadge,
      claimId: "IND-13",
    },
  ],
  maxValue: 145,
  sourceLine:
    "SOURCES: Uptime Institute Global Data Center Survey (2025–2026) · HPE / Supermicro / NVIDIA GB200 NVL72 Specs",
  claimIds: "IND-12, IND-13",
};
