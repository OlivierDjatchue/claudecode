import React from "react";
import { useCurrentFrame, useVideoConfig, interpolate, spring } from "remotion";

interface Timepoint {
  markName: string;
  timeSeconds: number;
}

interface CaptionsProps {
  timepoints: Timepoint[];
  brand: { accent: string; textPrimary: string; bg: string };
}

export const Captions: React.FC<CaptionsProps> = ({ timepoints, brand }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const currentSec = frame / fps;

  // Find current word index
  let currentIdx = -1;
  for (let i = 0; i < timepoints.length; i++) {
    if (currentSec >= timepoints[i].timeSeconds) {
      currentIdx = i;
    }
  }

  if (currentIdx < 0) return null;

  // Show a window of words around the current one
  const windowStart = Math.max(0, currentIdx - 4);
  const windowEnd = Math.min(timepoints.length - 1, currentIdx + 6);
  const visibleWords = timepoints.slice(windowStart, windowEnd + 1);

  const containerStyle: React.CSSProperties = {
    position: "absolute",
    bottom: 80,
    left: 0,
    right: 0,
    display: "flex",
    flexWrap: "wrap",
    justifyContent: "center",
    alignItems: "center",
    gap: "0 16px",
    padding: "0 120px",
  };

  return (
    <div style={containerStyle}>
      {visibleWords.map((tp, i) => {
        const globalIdx = windowStart + i;
        const isActive = globalIdx === currentIdx;
        const isPast = globalIdx < currentIdx;

        const wordStyle: React.CSSProperties = {
          fontFamily: "'Arial Black', Arial, sans-serif",
          fontSize: 42,
          fontWeight: 900,
          textTransform: "uppercase" as const,
          letterSpacing: 1,
          padding: "4px 10px",
          borderRadius: 8,
          transition: "all 0.1s",
          color: isActive
            ? brand.bg
            : isPast
            ? brand.accent + "88"
            : "#ffffff55",
          background: isActive ? brand.accent : "transparent",
          transform: isActive ? "scale(1.08)" : "scale(1)",
          display: "inline-block",
          textShadow: isActive ? "none" : "0 2px 8px rgba(0,0,0,0.8)",
        };

        return (
          <span key={globalIdx} style={wordStyle}>
            {tp.markName}
          </span>
        );
      })}
    </div>
  );
};
