import React from "react";
import { AbsoluteFill, Easing, interpolate, useCurrentFrame } from "remotion";
import { TOKENS } from "../tokens";

/**
 * Reusable TPL-MAP-GLOBAL (covers SH-007 — lightweight flat SVG dark-slate map).
 * Pure inline SVG polygons (simplified Natural Earth Europe/Atlantic/Eurasia silhouettes)
 * — zero external CDN fetches, zero WebGL, zero heavy TopoJSON parsing!
 */
export const WorldMapTemplate: React.FC<{ durationInFrames: number }> = ({
  durationInFrames,
}) => {
  const frame = useCurrentFrame();
  const ease = Easing.bezier(...TOKENS.timing.easeOut);

  // Smooth zoom gliding toward Western Europe (Netherlands + Southern Germany gate)
  const scale = interpolate(frame, [0, 115], [1.0, 2.05], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: ease,
  });
  const panX = interpolate(frame, [0, 115], [0, 220], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: ease,
  });
  const panY = interpolate(frame, [0, 115], [0, 165], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: ease,
  });

  const pulse = (frame % 48) / 48;
  const ringR1 = 8 + pulse * 30;
  const ringOp1 = (1 - pulse) * 0.75;

  const arcDraw = interpolate(frame, [38, 102], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: ease,
  });
  const labelOp = interpolate(frame, [62, 86], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const fadeOut = interpolate(
    frame,
    [durationInFrames - 10, durationInFrames],
    [1, 0],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );

  return (
    <AbsoluteFill
      style={{
        backgroundColor: TOKENS.colors.bg,
        overflow: "hidden",
        opacity: fadeOut,
      }}
    >
      {/* Subtle flat latitude/longitude graticule */}
      <svg
        width="1920"
        height="1080"
        viewBox="0 0 1920 1080"
        style={{
          position: "absolute",
          inset: 0,
          transform: `translate(${panX}px, ${panY}px) scale(${scale})`,
          transformOrigin: "840px 410px",
        }}
      >
        {/* Graticule */}
        {[200, 360, 520, 680, 840].map((y) => (
          <line
            key={`h-${y}`}
            x1={-400}
            y1={y}
            x2={2320}
            y2={y}
            stroke={TOKENS.colors.grid}
            strokeWidth={0.8}
            opacity={0.55}
          />
        ))}
        {[240, 480, 720, 960, 1200, 1440, 1680].map((x) => (
          <line
            key={`v-${x}`}
            x1={x}
            y1={-200}
            x2={x}
            y2={1280}
            stroke={TOKENS.colors.grid}
            strokeWidth={0.8}
            opacity={0.55}
          />
        ))}

        {/* Simplified balanced flat landmass silhouettes (Natural Earth schematic) */}
        <g fill="#151D26" stroke="#263344" strokeWidth={1.3}>
          {/* North America */}
          <path d="M 140 240 L 290 190 L 470 215 L 520 310 L 445 430 L 380 480 L 345 535 L 295 490 L 220 420 L 175 340 Z" />
          {/* Greenland */}
          <path d="M 555 155 L 665 145 L 685 215 L 585 245 Z" />
          {/* South America */}
          <path d="M 420 560 L 535 600 L 575 700 L 505 855 L 445 890 L 430 745 L 390 640 Z" />
          {/* UK / Ireland */}
          <path d="M 795 305 L 822 290 L 832 340 L 802 348 Z" />
          {/* Europe (incl. Netherlands, Germany, Iberia, Nordics, Italy) */}
          <path d="M 855 215 L 975 190 L 1065 245 L 1110 310 L 1040 410 L 975 435 L 930 415 L 885 435 L 835 425 L 845 365 L 870 325 L 915 290 L 865 260 Z" />
          {/* Africa */}
          <path d="M 845 465 L 995 465 L 1095 545 L 1065 705 L 995 815 L 930 805 L 895 660 L 825 570 Z" />
          {/* Asia */}
          <path d="M 1065 245 L 1280 215 L 1540 240 L 1660 320 L 1585 430 L 1470 500 L 1365 495 L 1280 560 L 1190 505 L 1115 470 L 1045 410 Z" />
          {/* Japan & Maritime SEA */}
          <path d="M 1615 355 L 1640 340 L 1645 395 L 1615 410 Z" />
          <path d="M 1455 540 L 1545 555 L 1565 595 L 1480 585 Z" />
          {/* Australia */}
          <path d="M 1495 665 L 1675 655 L 1710 755 L 1575 795 L 1485 735 Z" />
        </g>

        {/* Faint supply-chain corridor arcs (Europe -> East Asia / North America) */}
        <path
          d="M 885 335 Q 1230 225 1515 410"
          fill="none"
          stroke={TOKENS.colors.cobalt}
          strokeWidth={1.6}
          strokeDasharray="6 6"
          opacity={0.45 * arcDraw}
        />
        <path
          d="M 885 335 Q 640 240 390 365"
          fill="none"
          stroke={TOKENS.colors.cobalt}
          strokeWidth={1.4}
          strokeDasharray="6 6"
          opacity={0.35 * arcDraw}
        />

        {/* Highlighted European Gate Link: Netherlands (Veldhoven) <-> Germany (ZEISS) */}
        <line
          x1={882}
          y1={336}
          x2={916}
          y2={364}
          stroke={TOKENS.colors.cobalt}
          strokeWidth={2.2}
          strokeDasharray="48"
          strokeDashoffset={48 * (1 - arcDraw)}
        />

        {/* Pulse rings */}
        <circle
          cx={882}
          cy={336}
          r={ringR1}
          fill="none"
          stroke={TOKENS.colors.cobalt}
          strokeWidth={1.8}
          opacity={ringOp1}
        />
        <circle cx={882} cy={336} r={5.5} fill={TOKENS.colors.cobalt} />
        <circle
          cx={916}
          cy={364}
          r={4.2}
          fill={TOKENS.colors.text}
          opacity={arcDraw}
        />
      </svg>

      {/* Crisp screen-space editorial callout */}
      <div
        style={{
          position: "absolute",
          top: 120,
          left: 120,
          opacity: labelOp,
        }}
      >
        <div
          style={{
            fontFamily: TOKENS.fonts.mono,
            fontSize: 18,
            letterSpacing: "0.14em",
            color: TOKENS.colors.cobalt,
            marginBottom: 8,
          }}
        >
          SC-02 · GLOBAL CHOKEPOINT 01
        </div>
        <div
          style={{
            fontFamily: TOKENS.fonts.display,
            fontSize: 48,
            fontWeight: 700,
            color: TOKENS.colors.text,
            letterSpacing: "0.02em",
          }}
        >
          NETHERLANDS · GERMANY
        </div>
        <div
          style={{
            marginTop: 8,
            fontFamily: TOKENS.fonts.body,
            fontSize: 22,
            color: TOKENS.colors.meta,
          }}
        >
          EUV lithography systems &amp; ultra-precision optics
        </div>
      </div>
    </AbsoluteFill>
  );
};
