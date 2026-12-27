import React from "react";
import { AbsoluteFill, Composition } from "remotion";
import { PilotAnimatic } from "./compositions/PilotAnimatic";
import { PILOT_FPS, PILOT_TOTAL_FRAMES } from "./data/pilotData";
import { TOKENS } from "./tokens";

/** Preserved smoke-test composition from hardware validation step. */
const ScaffoldCheck: React.FC = () => (
  <AbsoluteFill
    style={{
      backgroundColor: TOKENS.colors.bg,
      color: TOKENS.colors.text,
      fontFamily: TOKENS.fonts.display,
      alignItems: "center",
      justifyContent: "center",
    }}
  >
    <div style={{ textAlign: "center" }}>
      <div style={{ fontSize: 56, fontWeight: 700, letterSpacing: "-0.02em" }}>
        THE AI GOLD RUSH
      </div>
      <div
        style={{
          marginTop: 12,
          fontSize: 22,
          fontFamily: TOKENS.fonts.mono,
          color: TOKENS.colors.meta,
          letterSpacing: "0.08em",
        }}
      >
        REMOTION SCAFFOLD · 1080P/24FPS READY · NO GPU REQUIRED
      </div>
    </div>
  </AbsoluteFill>
);

export const RemotionRoot: React.FC = () => (
  <>
    <Composition
      id="ScaffoldCheck"
      component={ScaffoldCheck}
      durationInFrames={72}
      fps={TOKENS.timing.fps}
      width={TOKENS.base.width}
      height={TOKENS.base.height}
    />
    <Composition
      id="PilotAnimatic"
      component={PilotAnimatic}
      durationInFrames={PILOT_TOTAL_FRAMES}
      fps={PILOT_FPS}
      width={TOKENS.base.width}
      height={TOKENS.base.height}
    />
  </>
);
