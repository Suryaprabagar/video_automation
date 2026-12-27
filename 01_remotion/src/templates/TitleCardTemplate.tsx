import React from "react";
import { AbsoluteFill, Easing, interpolate, useCurrentFrame } from "remotion";
import { TOKENS } from "../tokens";

interface TitleCardProps {
  mode: "cursor" | "main-title";
  durationInFrames: number;
}

/**
 * Reusable TPL-TITLE-CARD (covers SH-001 blinking cursor & SH-002 main title overlay).
 * Zero drop shadows, strict Archival Chalk #F2EFE9 on Void Slate #0B0F14.
 */
export const TitleCardTemplate: React.FC<TitleCardProps> = ({
  mode,
  durationInFrames,
}) => {
  const frame = useCurrentFrame();

  if (mode === "cursor") {
    // Calm 1 Hz blinking cursor (12 frames on, 12 frames off) with subtle fade-in
    const intro = interpolate(frame, [0, 12], [0, 1], {
      extrapolateRight: "clamp",
    });
    const blinkOn = Math.floor(frame / 12) % 2 === 0;
    return (
      <AbsoluteFill
        style={{
          backgroundColor: TOKENS.colors.bg,
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <div
          style={{
            width: 5,
            height: 76,
            backgroundColor: TOKENS.colors.text,
            opacity: intro * (blinkOn ? 1 : 0.08),
          }}
        />
      </AbsoluteFill>
    );
  }

  // SH-002 main title fade-in (00:06) and clean exit (00:10.5)
  const ease = Easing.bezier(...TOKENS.timing.easeOut);
  const fadeIn = interpolate(frame, [18, 42], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: ease,
  });
  const fadeOut = interpolate(
    frame,
    [durationInFrames - 24, durationInFrames - 4],
    [1, 0],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );
  const rise = interpolate(frame, [18, 42], [18, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: ease,
  });

  return (
    <AbsoluteFill
      style={{
        alignItems: "center",
        justifyContent: "center",
        pointerEvents: "none",
      }}
    >
      <div
        style={{
          opacity: fadeIn * fadeOut,
          transform: `translateY(${rise}px)`,
          textAlign: "center",
          padding: "28px 56px",
          backgroundColor: "rgba(11, 15, 20, 0.42)",
        }}
      >
        <div
          style={{
            fontFamily: TOKENS.fonts.display,
            fontSize: 82,
            fontWeight: 700,
            letterSpacing: "0.04em",
            color: TOKENS.colors.text,
            lineHeight: 1.05,
          }}
        >
          THE AI GOLD RUSH
        </div>
        <div
          style={{
            width: 120,
            height: 2,
            backgroundColor: TOKENS.colors.cobalt,
            margin: "22px auto 20px",
          }}
        />
        <div
          style={{
            fontFamily: TOKENS.fonts.mono,
            fontSize: 28,
            fontWeight: 500,
            letterSpacing: "0.18em",
            color: TOKENS.colors.text,
            opacity: 0.9,
          }}
        >
          WHO PAYS FOR THE FUTURE?
        </div>
      </div>
    </AbsoluteFill>
  );
};
