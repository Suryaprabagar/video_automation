import React from "react";
import {
  AbsoluteFill,
  Audio,
  interpolate,
  Sequence,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { AnimaticChrome } from "../components/AnimaticChrome";
import { PlaceholderPlate } from "../components/PlaceholderPlate";
import { PILOT_SHOTS } from "../data/pilotData";
import { BarChartTemplate } from "../templates/BarChartTemplate";
import { TitleCardTemplate } from "../templates/TitleCardTemplate";
import { WorldMapTemplate } from "../templates/WorldMapTemplate";
import { TOKENS } from "../tokens";

/**
 * Complete Stage A 60-second pilot animatic (SH-001 to SH-010 trimmed at 01:00.000).
 * 1,440 frames @ 24 fps = 60.000s exact.
 * Pure SVG/CSS + procedural sound placeholder WAV (no WebGL, no blur filters, zero paid assets).
 */
export const PilotAnimatic: React.FC = () => {
  const globalFrame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Closing 1.0s fade to Void Slate on trimmed SH-010 tail (00:59–01:00)
  const tailFade = interpolate(globalFrame, [1416, 1440], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill style={{ backgroundColor: TOKENS.colors.bg }}>
      <Audio src={staticFile("audio/pilot_soundbed_60s.wav")} volume={1} />

      <AbsoluteFill style={{ opacity: tailFade }}>
        {PILOT_SHOTS.map((shot) => (
          <Sequence
            key={shot.id}
            from={shot.startFrame}
            durationInFrames={shot.durationFrames}
            name={`${shot.id}_${shot.sceneId}`}
          >
            {/* Visual Layer */}
            {shot.id === "SH-001" && (
              <TitleCardTemplate
                mode="cursor"
                durationInFrames={shot.durationFrames}
              />
            )}

            {shot.id === "SH-002" && (
              <>
                <PlaceholderPlate
                  variant="server-aisle-still"
                  durationInFrames={shot.durationFrames}
                />
                <TitleCardTemplate
                  mode="main-title"
                  durationInFrames={shot.durationFrames}
                />
              </>
            )}

            {shot.id === "SH-003" && (
              <PlaceholderPlate
                variant="server-aisle-dolly"
                durationInFrames={shot.durationFrames}
              />
            )}

            {shot.id === "SH-004" && (
              <PlaceholderPlate
                variant="copper-manifold"
                durationInFrames={shot.durationFrames}
              />
            )}

            {shot.id === "SH-005" && (
              <BarChartTemplate durationInFrames={shot.durationFrames} />
            )}

            {shot.id === "SH-006" && (
              <PlaceholderPlate
                variant="coolant-flow"
                durationInFrames={shot.durationFrames}
              />
            )}

            {shot.id === "SH-007" && (
              <WorldMapTemplate durationInFrames={shot.durationFrames} />
            )}

            {shot.id === "SH-008" && (
              <PlaceholderPlate
                variant="dutch-campus"
                durationInFrames={shot.durationFrames}
              />
            )}

            {shot.id === "SH-009" && (
              <PlaceholderPlate
                variant="asml-cleanroom"
                durationInFrames={shot.durationFrames}
              />
            )}

            {shot.id === "SH-010" && (
              <PlaceholderPlate
                variant="optical-mirror"
                durationInFrames={shot.durationFrames}
              />
            )}

            {/* Discreet animatic chrome + [TEMP VO] timing caption */}
            <AnimaticChrome shot={shot} globalFrame={globalFrame} fps={fps} />
          </Sequence>
        ))}
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
