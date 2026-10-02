import React from "react";
import { AbsoluteFill } from "remotion";
import { FadeIn } from "./motion";
import { color, font } from "./theme";

type Tone = "light" | "dark";

// Recomposé d'après la capture du site, faute de fichier source. À remplacer par le SVG officiel.
export const Logo: React.FC<{ size?: number; tone?: Tone }> = ({ size = 40, tone = "light" }) => (
  <div style={{ fontFamily: font.logo, fontSize: size, lineHeight: 1, letterSpacing: "-0.01em", display: "flex", alignItems: "baseline" }}>
    <span style={{ fontWeight: 300, color: tone === "light" ? color.graphite : "rgba(255,255,255,0.78)" }}>bf+</span>
    <span style={{ fontWeight: 760, color: color.teal, marginLeft: "0.02em" }}>p</span>
  </div>
);

export const Folio: React.FC<{ n: string; label: string; tone?: Tone }> = ({ n, label, tone = "light" }) => (
  <div style={{ display: "flex", gap: 16, alignItems: "baseline", fontFamily: font.sans }}>
    <span style={{ color: color.teal, fontSize: 22, fontWeight: 400, fontVariantNumeric: "tabular-nums" }}>{n}</span>
    <span
      style={{
        color: tone === "light" ? color.graphite : "rgba(255,255,255,0.62)",
        fontSize: 17,
        fontWeight: 520,
        letterSpacing: "0.06em",
        textTransform: "uppercase",
      }}
    >
      {label}
    </span>
  </div>
);

export const Plus: React.FC<{ size?: number; tone?: string }> = ({ size = 22, tone = color.teal }) => (
  <span style={{ color: tone, fontWeight: 400, fontSize: size, lineHeight: 1, width: size * 0.9, display: "inline-block" }}>+</span>
);

export const Stage: React.FC<{
  n: string;
  label: string;
  tone?: Tone;
  bg?: string;
  children: React.ReactNode;
}> = ({ n, label, tone = "light", bg, children }) => (
  <AbsoluteFill style={{ background: bg ?? (tone === "light" ? color.paper : color.ink), fontFamily: font.sans, color: tone === "light" ? color.ink : "#fff" }}>
    <FadeIn at={0.1} rise={0} style={{ position: "absolute", left: 120, right: 120, top: 72, display: "flex", justifyContent: "space-between", alignItems: "center" }}>
      <Folio n={n} label={label} tone={tone} />
      <Logo size={34} tone={tone} />
    </FadeIn>
    {children}
  </AbsoluteFill>
);

export const Caveat: React.FC<{ children: React.ReactNode; tone?: Tone; style?: React.CSSProperties }> = ({ children, tone = "light", style }) => (
  <div
    style={{
      display: "inline-flex",
      alignItems: "center",
      gap: 12,
      fontSize: 25,
      fontWeight: 500,
      color: tone === "light" ? color.wait : "#E8B54A",
      background: tone === "light" ? color.waitSoft : "rgba(232,181,74,0.1)",
      border: `1px solid ${tone === "light" ? "#EAD3A2" : "rgba(232,181,74,0.35)"}`,
      borderRadius: 4,
      padding: "9px 14px",
      ...style,
    }}
  >
    <span style={{ width: 7, height: 7, borderRadius: 7, background: "currentColor", flex: "none" }} />
    {children}
  </div>
);
