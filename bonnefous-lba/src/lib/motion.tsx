import React from "react";
import { Easing, interpolate, useCurrentFrame } from "remotion";
import { FPS } from "./theme";

// Tous les temps de ce fichier sont en secondes, relatifs au début de la scène.
const easeOut = Easing.bezier(0.16, 1, 0.3, 1);
const easeInOut = Easing.bezier(0.65, 0, 0.35, 1);

export const useTime = () => useCurrentFrame() / FPS;

export const ramp = (t: number, at: number, dur: number, ease = easeOut) =>
  interpolate(t, [at, at + dur], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: ease });

export const rampInOut = (t: number, at: number, dur: number) => ramp(t, at, dur, easeInOut);

// Visible entre `from` et `to`, avec un fondu à l'entrée et à la sortie.
export const visible = (t: number, from: number, to: number, fade = 0.45) =>
  Math.min(ramp(t, from, fade), 1 - ramp(t, to - fade, fade, easeInOut));

type Box = { style?: React.CSSProperties; className?: string; children?: React.ReactNode };

export const LineUp: React.FC<Box & { at: number; dur?: number }> = ({ at, dur = 0.7, children, style, className }) => {
  const p = ramp(useTime(), at, dur);
  return (
    <span className={className} style={{ display: "block", overflow: "hidden", paddingBottom: "0.1em", marginBottom: "-0.1em", ...style }}>
      <span style={{ display: "block", transform: `translateY(${(1 - p) * 108}%)`, opacity: 0.25 + p * 0.75 }}>{children}</span>
    </span>
  );
};

export const FadeIn: React.FC<Box & { at: number; dur?: number; rise?: number }> = ({ at, dur = 0.55, rise = 14, children, style, className }) => {
  const p = ramp(useTime(), at, dur);
  return (
    <div className={className} style={{ opacity: p, transform: `translateY(${(1 - p) * rise}px)`, ...style }}>
      {children}
    </div>
  );
};

export const Shown: React.FC<Box & { from: number; to: number; fade?: number; rise?: number }> = ({
  from,
  to,
  fade = 0.45,
  rise = 0,
  children,
  style,
  className,
}) => {
  const t = useTime();
  const o = visible(t, from, to, fade);
  if (o <= 0) return null;
  const enter = ramp(t, from, fade + 0.2);
  return (
    <div className={className} style={{ opacity: o, transform: `translateY(${(1 - enter) * rise}px)`, ...style }}>
      {children}
    </div>
  );
};

export const Rule: React.FC<{ at: number; dur?: number; color: string; width?: number | string; thickness?: number; vertical?: boolean; length?: number | string }> = ({
  at,
  dur = 0.8,
  color,
  width = "100%",
  thickness = 1,
  vertical,
  length,
}) => {
  const p = ramp(useTime(), at, dur);
  if (vertical) {
    return <div style={{ width: thickness, height: length ?? "100%", background: color, transform: `scaleY(${p})`, transformOrigin: "top" }} />;
  }
  return <div style={{ width, height: thickness, background: color, transform: `scaleX(${p})`, transformOrigin: "left center" }} />;
};

export const Count: React.FC<{ to: number; at: number; dur?: number; from?: number; format?: (n: number) => string }> = ({
  to,
  at,
  dur = 1.2,
  from = 0,
  format = groupThousands,
}) => {
  const p = ramp(useTime(), at, dur);
  return <>{format(Math.round(from + (to - from) * p))}</>;
};

// 1 200, 50 000 : espace fine insécable, comme dans un texte suisse romand soigné.
export const groupThousands = (n: number) => String(n).replace(/\B(?=(\d{3})+(?!\d))/g, " ");
