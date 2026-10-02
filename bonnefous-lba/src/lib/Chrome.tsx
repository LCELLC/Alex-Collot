import React from "react";
import { color, font } from "./theme";

// Wordmark provisoire, en attendant le SVG officiel du logo.
export const Wordmark: React.FC<{ tone?: "ink" | "paper"; size?: number }> = ({ tone = "ink", size = 22 }) => {
  const c = tone === "ink" ? color.ink : color.paper;
  return (
    <div style={{ fontFamily: font.sans, fontSize: size, letterSpacing: "-0.02em", color: c, lineHeight: 1 }}>
      <span style={{ fontWeight: 620 }}>bonnefous</span>
      <span style={{ fontWeight: 380, opacity: 0.72 }}>partners</span>
    </div>
  );
};

export const Folio: React.FC<{ index: string; label: string; tone?: "ink" | "paper" }> = ({ index, label, tone = "ink" }) => {
  const c = tone === "ink" ? color.stone : "rgba(243,240,232,0.6)";
  return (
    <div style={{ fontFamily: font.mono, fontSize: 18, letterSpacing: "0.04em", color: c, display: "flex", gap: 18, textTransform: "uppercase" }}>
      <span>{index}</span>
      <span>{label}</span>
    </div>
  );
};
