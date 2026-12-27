import React from "react";
import { AbsoluteFill, Easing, interpolate, useCurrentFrame } from "remotion";
import { EpistemicPill } from "../components/EpistemicPill";
import { RACK_POWER_CHART } from "../data/pilotData";
import { TOKENS } from "../tokens";

/**
 * Reusable TPL-BAR-CHART (covers SH-005 — zero-baseline proportional bars, tabular numerals).
 * Strict bindings to IND-12 (Uptime Institute) & IND-13 (NVIDIA GB200 NVL72).
 */
export const BarChartTemplate: React.FC<{ durationInFrames: number }> = ({
  durationInFrames,
}) => {
  const frame = useCurrentFrame();
  const ease = Easing.bezier(...TOKENS.timing.easeOut);

  const headerOpacity = interpolate(frame, [0, 12], [0, 1], {
    extrapolateRight: "clamp",
  });
  const fadeOut = interpolate(
    frame,
    [durationInFrames - 10, durationInFrames],
    [1, 0],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );

  const chartLeft = 140;
  const chartRight = 140;
  const gridMax = RACK_POWER_CHART.maxValue;
  const ticks = [0, 40, 80, 120, 140];

  return (
    <AbsoluteFill
      style={{
        backgroundColor: TOKENS.colors.bg,
        color: TOKENS.colors.text,
        fontFamily: TOKENS.fonts.body,
        opacity: fadeOut,
      }}
    >
      {/* Top overline + mandatory badge */}
      <div
        style={{
          position: "absolute",
          top: 112,
          left: chartLeft,
          right: chartRight,
          display: "flex",
          justifyContent: "space-between",
          alignItems: "flex-start",
          opacity: headerOpacity,
        }}
      >
        <div>
          <div
            style={{
              fontFamily: TOKENS.fonts.mono,
              fontSize: 20,
              color: TOKENS.colors.meta,
              letterSpacing: "0.09em",
              marginBottom: 14,
            }}
          >
            {RACK_POWER_CHART.overline}
          </div>
          <div
            style={{
              fontFamily: TOKENS.fonts.display,
              fontSize: 56,
              fontWeight: 700,
              letterSpacing: "-0.02em",
              lineHeight: 1.1,
            }}
          >
            {RACK_POWER_CHART.title}
          </div>
        </div>
        <EpistemicPill badge="MEASURED SPEC" fontSize={20} />
      </div>

      {/* Zero-truncated SVG/CSS horizontal bars */}
      <div
        style={{
          position: "absolute",
          top: 330,
          left: chartLeft,
          right: chartRight,
          height: 410,
        }}
      >
        {/* Vertical gridlines */}
        <svg
          width="1640"
          height="410"
          viewBox="0 0 1640 410"
          style={{ position: "absolute", top: 0, left: 0 }}
        >
          {ticks.map((t) => {
            const x = 440 + ((1140 * t) / gridMax);
            return (
              <g key={t}>
                <line
                  x1={x}
                  y1={0}
                  x2={x}
                  y2={350}
                  stroke={t === 0 ? TOKENS.colors.meta : TOKENS.colors.grid}
                  strokeWidth={t === 0 ? 2 : 1.5}
                />
                <text
                  x={x}
                  y={386}
                  fill={TOKENS.colors.meta}
                  fontSize="18"
                  fontFamily={TOKENS.fonts.mono}
                  textAnchor="middle"
                >
                  {t} kW
                </text>
              </g>
            );
          })}
          {/* Peak marker dotted line at 192 kW note off-scale arrow */}
        </svg>

        {/* Two proportional data rows */}
        {RACK_POWER_CHART.bars.map((bar, idx) => {
          const delay = idx === 0 ? 8 : 22;
          const progress = interpolate(frame, [delay, delay + 26], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
            easing: ease,
          });
          const widthPx = (1140 * bar.value) / gridMax * progress;
          const topY = idx === 0 ? 58 : 210;

          return (
            <div
              key={bar.claimId}
              style={{
                position: "absolute",
                top: topY,
                left: 0,
                right: 0,
                display: "flex",
                alignItems: "center",
                height: 92,
              }}
            >
              {/* Left label block — flexShrink: 0 guarantees exact 0 kW axis alignment */}
              <div
                style={{
                  width: 440,
                  flexShrink: 0,
                  paddingRight: 30,
                  boxSizing: "border-box",
                  textAlign: "right",
                }}
              >
                <div
                  style={{
                    fontSize: 28,
                    fontWeight: 600,
                    color: TOKENS.colors.text,
                    lineHeight: 1.15,
                  }}
                >
                  {bar.label}
                </div>
                <div
                  style={{
                    marginTop: 6,
                    fontSize: 17,
                    color: TOKENS.colors.meta,
                    lineHeight: 1.25,
                  }}
                >
                  {bar.sublabel}
                </div>
              </div>

              {/* Proportional zero-based bar — locked strictly to SVG x=440 */}
              <div
                style={{
                  marginLeft: 0,
                  display: "flex",
                  alignItems: "center",
                  gap: 20,
                }}
              >
                <div
                  style={{
                    height: 62,
                    width: Math.max(4, widthPx),
                    backgroundColor: bar.color,
                  }}
                />
                <div
                  style={{
                    opacity: progress > 0.35 ? 1 : 0,
                    fontFamily: TOKENS.fonts.display,
                    fontSize: 38,
                    fontWeight: 700,
                    fontVariantNumeric: "tabular-nums",
                    color: bar.color === TOKENS.colors.cobalt
                      ? TOKENS.colors.text
                      : TOKENS.colors.meta,
                    whiteSpace: "nowrap",
                  }}
                >
                  {bar.displayValue}
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Inline scope note + multiplier pill */}
      <div
        style={{
          position: "absolute",
          bottom: 185,
          left: chartLeft,
          right: chartRight,
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          borderTop: `1px solid ${TOKENS.colors.grid}`,
          paddingTop: 22,
          opacity: interpolate(frame, [38, 52], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          }),
        }}
      >
        <div
          style={{
            fontFamily: TOKENS.fonts.mono,
            fontSize: 17,
            color: TOKENS.colors.meta,
            letterSpacing: "0.04em",
          }}
        >
          {RACK_POWER_CHART.sourceLine}
        </div>
        <div
          style={{
            fontFamily: TOKENS.fonts.mono,
            fontSize: 18,
            color: TOKENS.colors.amber,
            letterSpacing: "0.06em",
          }}
        >
          ~12× DENSITY JUMP (NOMINAL)
        </div>
      </div>
    </AbsoluteFill>
  );
};
