import React from "react";
import { AbsoluteFill } from "remotion";
import { PilotShotSpec } from "../data/pilotData";
import { TOKENS } from "../tokens";

interface AnimaticChromeProps {
  shot: PilotShotSpec;
  globalFrame: number;
  fps: number;
}

function formatTc(frame: number, fps: number): string {
  const totalSec = Math.floor(frame / fps);
  const rem = frame % fps;
  const m = Math.floor(totalSec / 60);
  const s = totalSec % 60;
  return `${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}:${String(rem).padStart(2, "0")}`;
}

/**
 * Discreet animatic review overlay:
 * - Top-left: shot ID, scene, asset slot label
 * - Top-right: live timecode & claim IDs
 * - Bottom-center: [TEMP VO] narration timing guide strip (removable for final master)
 */
export const AnimaticChrome: React.FC<AnimaticChromeProps> = ({
  shot,
  globalFrame,
  fps,
}) => {
  return (
    <AbsoluteFill style={{ pointerEvents: "none" }}>
      {/* Top hairline HUD inside safe margin — dark pill ensures contrast on bright cleanroom shots */}
      <div
        style={{
          position: "absolute",
          top: 28,
          left: 54,
          right: 54,
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          fontFamily: TOKENS.fonts.mono,
          fontSize: 16,
          letterSpacing: "0.08em",
          color: "rgba(242, 239, 233, 0.82)",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 14,
            padding: "6px 14px",
            backgroundColor: "rgba(11, 15, 20, 0.72)",
            borderRadius: 4,
          }}
        >
          <span
            style={{
              padding: "3px 8px",
              border: "1px solid rgba(232, 155, 45, 0.65)",
              color: TOKENS.colors.amber,
              borderRadius: 3,
              fontSize: 14,
            }}
          >
            STAGE A ANIMATIC
          </span>
          <span>
            {shot.id} · {shot.sceneId}
          </span>
          <span style={{ color: "rgba(186, 196, 210, 0.85)" }}>
            {shot.assetLabel}
          </span>
        </div>

        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 16,
            padding: "6px 14px",
            backgroundColor: "rgba(11, 15, 20, 0.72)",
            borderRadius: 4,
          }}
        >
          {shot.claimIds.length > 0 && (
            <span style={{ color: TOKENS.colors.cobalt }}>
              {shot.claimIds.join(" · ")}
            </span>
          )}
          <span style={{ fontVariantNumeric: "tabular-nums" }}>
            {formatTc(globalFrame, fps)}
          </span>
        </div>
      </div>

      {/* Bottom [TEMP VO] guide caption */}
      {shot.narration && (
        <div
          style={{
            position: "absolute",
            left: 140,
            right: 140,
            bottom: 44,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: 6,
          }}
        >
          <div
            style={{
              padding: "10px 24px",
              backgroundColor: "rgba(11, 15, 20, 0.78)",
              borderLeft: `3px solid ${TOKENS.colors.cobalt}`,
              color: TOKENS.colors.text,
              fontFamily: TOKENS.fonts.body,
              fontSize: 27,
              fontWeight: 400,
              lineHeight: 1.32,
              textAlign: "center",
              maxWidth: 1480,
            }}
          >
            {shot.narration}
          </div>
          <div
            style={{
              fontFamily: TOKENS.fonts.mono,
              fontSize: 13,
              letterSpacing: "0.09em",
              color: "rgba(138, 149, 165, 0.7)",
              textTransform: "uppercase",
            }}
          >
            [TEMP VO GUIDE] · SFX: {shot.sfxCue}
          </div>
        </div>
      )}
    </AbsoluteFill>
  );
};
