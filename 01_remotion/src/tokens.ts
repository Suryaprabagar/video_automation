/**
 * Shared design tokens locked to 08_VISUAL_STYLE_GUIDE.md.
 * All coordinates/sizes are authored on a logical 1920x1080 base canvas and scaled
 * cleanly by Remotion width/height (0.667x for 720p drafts, 1x for 1080p, 2x if 4K ever run elsewhere).
 */
export const TOKENS = {
  colors: {
    bg: "#0B0F14", // Void Slate
    grid: "#1C2632", // Rack Steel
    text: "#F2EFE9", // Archival Chalk
    meta: "#8A95A5", // Lead Grey
    cobalt: "#2F8CFF", // Liquid Cobalt
    amber: "#E89B2D", // Substation Amber
    terracotta: "#C94A38", // Oxide Terracotta
    teal: "#2CA89D", // Geothermal Teal
  },
  fonts: {
    display: "'Inter', 'IBM Plex Sans', system-ui, sans-serif",
    body: "'IBM Plex Sans', system-ui, sans-serif",
    mono: "'IBM Plex Mono', Consolas, monospace",
  },
  timing: {
    fps: 24,
    easeOut: [0.22, 1, 0.36, 1] as const,
  },
  safeMargin1080p: { x: 120, y: 80 },
  base: { width: 1920, height: 1080 },
} as const;

export type EpistemicBadge =
  | "MEASURED"
  | "MEASURED SPEC"
  | "EST."
  | "SURVEY EST."
  | "PROJ."
  | "GUIDE"
  | "SCENARIO"
  | "CAVEAT";

export const BADGE_COLOR: Record<EpistemicBadge, string> = {
  MEASURED: TOKENS.colors.text,
  "MEASURED SPEC": TOKENS.colors.text,
  "EST.": TOKENS.colors.cobalt,
  "SURVEY EST.": TOKENS.colors.cobalt,
  "PROJ.": TOKENS.colors.amber,
  GUIDE: TOKENS.colors.amber,
  SCENARIO: TOKENS.colors.terracotta,
  CAVEAT: TOKENS.colors.amber,
};
