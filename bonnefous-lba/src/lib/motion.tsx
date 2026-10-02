import React from "react";
import { Easing, interpolate, useCurrentFrame } from "remotion";

const out = Easing.bezier(0.16, 1, 0.3, 1);

export const progress = (frame: number, start: number, duration: number) =>
  interpolate(frame, [start, start + duration], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: out,
  });

// Une ligne qui monte depuis sous sa ligne de base, masquée. Pas de fondu : ça reste net.
export const LineUp: React.FC<{
  at: number;
  duration?: number;
  children: React.ReactNode;
  style?: React.CSSProperties;
  className?: string;
}> = ({ at, duration = 18, children, style, className }) => {
  const frame = useCurrentFrame();
  const p = progress(frame, at, duration);
  return (
    <span className={className} style={{ display: "block", overflow: "hidden", paddingBottom: "0.08em", ...style }}>
      <span style={{ display: "block", transform: `translateY(${(1 - p) * 105}%)` }}>{children}</span>
    </span>
  );
};

export const FadeIn: React.FC<{
  at: number;
  duration?: number;
  rise?: number;
  children: React.ReactNode;
  style?: React.CSSProperties;
  className?: string;
}> = ({ at, duration = 14, rise = 12, children, style, className }) => {
  const frame = useCurrentFrame();
  const p = progress(frame, at, duration);
  return (
    <div className={className} style={{ opacity: p, transform: `translateY(${(1 - p) * rise}px)`, ...style }}>
      {children}
    </div>
  );
};

export const Rule: React.FC<{ at: number; duration?: number; color: string; width: number | string; thickness?: number }> = ({
  at,
  duration = 22,
  color,
  width,
  thickness = 2,
}) => {
  const frame = useCurrentFrame();
  const p = progress(frame, at, duration);
  return (
    <div style={{ width, height: thickness, background: color, transform: `scaleX(${p})`, transformOrigin: "left center" }} />
  );
};
