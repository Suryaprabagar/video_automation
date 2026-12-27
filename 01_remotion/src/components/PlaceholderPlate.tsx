import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import { TOKENS } from "../tokens";

type PlaceholderVariant =
  | "server-aisle-still"
  | "server-aisle-dolly"
  | "copper-manifold"
  | "coolant-flow"
  | "dutch-campus"
  | "asml-cleanroom"
  | "optical-mirror";

interface PlaceholderPlateProps {
  variant: PlaceholderVariant;
  durationInFrames: number;
}

/**
 * Clean architectural SVG/CSS placeholder artwork for unavailable AI/stock media.
 * Zero external files, zero heavy blurs, zero WebGL — keeps framing, lighting tone,
 * and Ken Burns camera movement accurately testable on 8 GB RAM laptops!
 */
export const PlaceholderPlate: React.FC<PlaceholderPlateProps> = ({
  variant,
  durationInFrames,
}) => {
  const frame = useCurrentFrame();
  const t = frame / Math.max(1, durationInFrames);

  // Subtle documentary motorized camera feel
  const kbScale =
    variant === "server-aisle-dolly"
      ? interpolate(t, [0, 1], [1.0, 1.14])
      : variant === "server-aisle-still"
        ? 1.0
        : interpolate(t, [0, 1], [1.0, 1.045]);

  const kbX =
    variant === "copper-manifold" || variant === "optical-mirror"
      ? interpolate(t, [0, 1], [-14, 14])
      : 0;

  return (
    <AbsoluteFill style={{ backgroundColor: TOKENS.colors.bg, overflow: "hidden" }}>
      <AbsoluteFill
        style={{
          transform: `translateX(${kbX}px) scale(${kbScale})`,
          transformOrigin: "50% 50%",
        }}
      >
        {(variant === "server-aisle-still" || variant === "server-aisle-dolly") && (
          <svg width="1920" height="1080" viewBox="0 0 1920 1080">
            {/* Symmetrical ceiling light strip */}
            <polygon points="880,0 1040,0 990,540 930,540" fill="#182230" />
            <polygon points="940,0 980,0 966,540 954,540" fill="#DCEBFF" opacity="0.22" />
            {/* Left & Right matte black cabinet rows receding to vanishing point */}
            {[0, 1, 2, 3, 4, 5].map((i) => {
              const p = i / 6;
              const lx = 80 + p * 740;
              const rx = 1840 - p * 740;
              const topY = 40 + p * 440;
              const botY = 1040 - p * 420;
              const w = 135 * (1 - p * 0.72);
              const blink = ((frame + i * 7) % 30) < 16 ? 0.95 : 0.25;
              return (
                <g key={i}>
                  <rect x={lx} y={topY} width={w} height={botY - topY} fill="#121922" stroke="#222E3D" strokeWidth={2} />
                  <rect x={rx - w} y={topY} width={w} height={botY - topY} fill="#121922" stroke="#222E3D" strokeWidth={2} />
                  {/* Cobalt status LEDs */}
                  <circle cx={lx + w - 16} cy={topY + (botY - topY) * 0.28} r={Math.max(2, 5 * (1 - p * 0.65))} fill={TOKENS.colors.cobalt} opacity={blink} />
                  <circle cx={lx + w - 16} cy={topY + (botY - topY) * 0.44} r={Math.max(2, 4 * (1 - p * 0.65))} fill={TOKENS.colors.cobalt} opacity={0.65} />
                  <circle cx={rx - w + 16} cy={topY + (botY - topY) * 0.34} r={Math.max(2, 5 * (1 - p * 0.65))} fill={TOKENS.colors.cobalt} opacity={blink} />
                  <circle cx={rx - w + 16} cy={topY + (botY - topY) * 0.50} r={Math.max(2, 4 * (1 - p * 0.65))} fill={TOKENS.colors.cobalt} opacity={0.55} />
                </g>
              );
            })}
            {/* Reflective aisle floor */}
            <polygon points="0,1080 1920,1080 1100,620 820,620" fill="#0F151D" />
            <line x1={960} y1={620} x2={960} y2={1080} stroke={TOKENS.colors.cobalt} strokeWidth={1.5} opacity={0.18} />
          </svg>
        )}

        {variant === "copper-manifold" && (
          <svg width="1920" height="1080" viewBox="0 0 1920 1080">
            <rect width="1920" height="1080" fill="#10161F" />
            {/* Brushed vertical copper busbars */}
            <rect x={360} y={0} width={110} height={1080} fill="#8C583A" opacity={0.78} />
            <rect x={385} y={0} width={22} height={1080} fill="#C98A63" opacity={0.45} />
            <rect x={520} y={0} width={88} height={1080} fill="#6F442C" opacity={0.72} />
            {/* Braided liquid-cooling manifold tubes */}
            {[280, 460, 640].map((y, idx) => (
              <g key={y}>
                <path
                  d={`M 600 ${y} C 980 ${y - 60}, 1220 ${y + 110}, 1920 ${y + 40}`}
                  fill="none"
                  stroke="#1C2632"
                  strokeWidth={68 - idx * 8}
                />
                <path
                  d={`M 600 ${y} C 980 ${y - 60}, 1220 ${y + 110}, 1920 ${y + 40}`}
                  fill="none"
                  stroke={TOKENS.colors.cobalt}
                  strokeWidth={3}
                  opacity={0.35}
                />
              </g>
            ))}
          </svg>
        )}

        {variant === "coolant-flow" && (
          <svg width="1920" height="1080" viewBox="0 0 1920 1080">
            <rect width="1920" height="1080" fill="#0C131C" />
            {/* Sight-glass horizontal cylinder */}
            <rect x={0} y={390} width={1920} height={300} fill="#141F2B" stroke="#2B3D52" strokeWidth={4} />
            <rect x={0} y={425} width={1920} height={230} fill="#14324D" opacity={0.48} />
            {/* Flowing clear laminar micro-bubbles */}
            {Array.from({ length: 22 }).map((_, i) => {
              const bx = ((i * 118 + frame * 11) % 2100) - 90;
              const by = 455 + ((i * 53) % 170);
              const r = 4 + (i % 4) * 3;
              return (
                <circle
                  key={i}
                  cx={bx}
                  cy={by}
                  r={r}
                  fill="none"
                  stroke="#A8D4FF"
                  strokeWidth={2}
                  opacity={0.55}
                />
              );
            })}
            <line x1={0} y1={435} x2={1920} y2={435} stroke="#CBE4FF" strokeWidth={3} opacity={0.28} />
          </svg>
        )}

        {variant === "dutch-campus" && (
          <svg width="1920" height="1080" viewBox="0 0 1920 1080">
            {/* Overcast European sky */}
            <rect width="1920" height="470" fill="#2A3542" />
            {/* Flat green polders & straight drainage canals */}
            <rect y={470} width="1920" height={610} fill="#1E2F2A" />
            {[240, 580, 960, 1340, 1680].map((x) => (
              <polygon key={x} points={`${x - 6},470 ${x + 6},470 ${x + (x - 960) * 0.45 + 14},1080 ${x + (x - 960) * 0.45 - 14},1080`} fill="#192936" />
            ))}
            {/* Minimalist white-and-glass campus buildings */}
            <rect x={470} y={510} width={540} height={150} fill="#313E4C" stroke="#53667A" strokeWidth={2} />
            <rect x={1035} y={540} width={380} height={120} fill="#26313E" stroke="#4D6073" strokeWidth={2} />
          </svg>
        )}

        {variant === "asml-cleanroom" && (
          <svg width="1920" height="1080" viewBox="0 0 1920 1080">
            <rect width="1920" height="1080" fill="#DCE3EC" />
            <rect y={760} width="1920" height={320} fill="#B8C4D4" />
            {/* Ceiling clinical grid */}
            {[240, 480, 720, 960, 1200, 1440, 1680].map((x) => (
              <line key={x} x1={x} y1={0} x2={960 + (x - 960) * 0.4} y2={240} stroke="#F5F8FC" strokeWidth={6} opacity={0.85} />
            ))}
            {/* Huge spotless cylindrical stainless EUV module */}
            <rect x={580} y={220} width={760} height={540} fill="#9BA9BB" stroke="#6B7A8C" strokeWidth={3} />
            <rect x={630} y={220} width={110} height={540} fill="#C6D0DC" opacity={0.65} />
            {/* Tiny technician silhouettes for scale */}
            <circle cx={430} cy={620} r={18} fill="#445263" />
            <rect x={410} y={640} width={40} height={120} rx={10} fill="#F2F5F8" stroke="#8594A6" strokeWidth={2} />
          </svg>
        )}

        {variant === "optical-mirror" && (
          <svg width="1920" height="1080" viewBox="0 0 1920 1080">
            <rect width="1920" height="1080" fill="#0E141C" />
            <circle cx={960} cy={540} r={340} fill="#182230" stroke="#3E5066" strokeWidth={18} />
            <circle cx={960} cy={540} r={295} fill="#1B2A3C" />
            {/* Rotating subtle cobalt specular edge arc */}
            <path
              d="M 730 370 A 280 280 0 0 1 1170 350"
              fill="none"
              stroke={TOKENS.colors.cobalt}
              strokeWidth={6}
              opacity={0.55}
            />
            <path
              d="M 750 695 A 280 280 0 0 0 1165 715"
              fill="none"
              stroke={TOKENS.colors.text}
              strokeWidth={3}
              opacity={0.28}
            />
          </svg>
        )}
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
