import React from "react";
import { BADGE_COLOR, EpistemicBadge, TOKENS } from "../tokens";

interface EpistemicPillProps {
  badge: EpistemicBadge;
  fontSize?: number;
}

export const EpistemicPill: React.FC<EpistemicPillProps> = ({
  badge,
  fontSize = 20,
}) => {
  const color = BADGE_COLOR[badge];
  return (
    <span
      style={{
        display: "inline-flex",
        alignItems: "center",
        padding: "5px 12px",
        border: `1.5px solid ${color}`,
        borderRadius: 4,
        color,
        fontFamily: TOKENS.fonts.mono,
        fontSize,
        fontWeight: 600,
        letterSpacing: "0.08em",
        textTransform: "uppercase",
        backgroundColor: "rgba(11, 15, 20, 0.72)",
        whiteSpace: "nowrap",
      }}
    >
      [{badge}]
    </span>
  );
};
