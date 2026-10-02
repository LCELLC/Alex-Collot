import React from "react";
import { interpolate } from "remotion";
import { ramp, useTime } from "../lib/motion";
import { color, font } from "../lib/theme";
import type { Risk } from "./data";

export const tone = {
  ok: { fg: color.ok, bg: color.okSoft, line: "#BFDCCB" },
  wait: { fg: color.wait, bg: color.waitSoft, line: "#EAD3A2" },
  alert: { fg: color.alert, bg: color.alertSoft, line: "#F0C4BD" },
  teal: { fg: color.tealDeep, bg: color.tealSoft, line: color.tealLine },
  neutral: { fg: color.graphite, bg: color.mist2, line: color.rule },
};
export type Tone = keyof typeof tone;

export const Badge: React.FC<{ t: Tone; children: React.ReactNode; dot?: boolean; style?: React.CSSProperties }> = ({ t, children, dot = true, style }) => (
  <span
    className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-[4px] border px-2 py-[3px] text-[14px] font-medium leading-none"
    style={{ color: tone[t].fg, background: tone[t].bg, borderColor: tone[t].line, ...style }}
  >
    {dot && <span className="h-[6px] w-[6px] rounded-full" style={{ background: "currentColor" }} />}
    {children}
  </span>
);

export const riskTone = (r: Risk): Tone => (r === "Élevé" ? "alert" : r === "Moyen" ? "wait" : "neutral");

export const RiskPill: React.FC<{ risk: Risk }> = ({ risk }) => {
  const level = risk === "Élevé" ? 3 : risk === "Moyen" ? 2 : 1;
  const c = tone[riskTone(risk)].fg;
  return (
    <span className="inline-flex items-center gap-2 text-[15px]" style={{ color: c }}>
      <span className="flex gap-[2px]">
        {[1, 2, 3].map((i) => (
          <span key={i} className="h-[12px] w-[4px] rounded-[1px]" style={{ background: i <= level ? c : color.rule }} />
        ))}
      </span>
      {risk}
    </span>
  );
};

export const Button: React.FC<{ kind?: "primary" | "ghost" | "danger"; children: React.ReactNode; pressed?: number; style?: React.CSSProperties }> = ({
  kind = "ghost",
  children,
  pressed = 0,
  style,
}) => {
  const base = "inline-flex items-center justify-center whitespace-nowrap rounded-[5px] px-3 h-[32px] text-[14.5px] font-medium";
  const k =
    kind === "primary"
      ? { background: color.teal, color: "#fff", border: `1px solid ${color.teal}` }
      : kind === "danger"
        ? { background: "#fff", color: color.alert, border: `1px solid #E9B8B0` }
        : { background: "#fff", color: color.ink, border: `1px solid ${color.rule}` };
  return (
    <span className={base} style={{ ...k, transform: `scale(${1 - pressed * 0.05})`, filter: pressed ? "brightness(0.93)" : undefined, ...style }}>
      {children}
    </span>
  );
};

export const Avatar: React.FC<{ initials: string; size?: number; teal?: boolean }> = ({ initials, size = 30, teal }) => (
  <span
    className="inline-flex items-center justify-center rounded-full font-semibold"
    style={{ width: size, height: size, fontSize: size * 0.4, background: teal ? color.teal : "#DADADA", color: teal ? "#fff" : color.graphite }}
  >
    {initials}
  </span>
);

export const Mono: React.FC<{ children: React.ReactNode; className?: string; style?: React.CSSProperties }> = ({ children, className, style }) => (
  <span className={className} style={{ fontFamily: font.mono, fontSize: "0.88em", letterSpacing: "-0.01em", ...style }}>
    {children}
  </span>
);

type Key = { t: number; x: number; y: number; click?: boolean };

// Curseur piloté par des points de passage (temps absolus de la scène, coordonnées dans la fenêtre).
export const Cursor: React.FC<{ path: Key[] }> = ({ path }) => {
  const t = useTime();
  if (t < path[0].t - 0.3) return null;
  const times = path.map((k) => k.t);
  const opts = { extrapolateLeft: "clamp" as const, extrapolateRight: "clamp" as const, easing: (v: number) => 1 - Math.pow(1 - v, 3) };
  const seg = Math.max(0, times.findIndex((x) => x > t) - 1);
  const i = t >= times[times.length - 1] ? times.length - 1 : seg;
  const a = path[i];
  const b = path[Math.min(i + 1, path.length - 1)];
  const x = a === b ? a.x : interpolate(t, [a.t, b.t], [a.x, b.x], opts);
  const y = a === b ? a.y : interpolate(t, [a.t, b.t], [a.y, b.y], opts);
  const clicks = path.filter((k) => k.click);
  const ripple = clicks.map((k) => ({ k, p: ramp(t, k.t, 0.45) })).find(({ p }) => p > 0 && p < 1);
  return (
    <>
      {ripple && (
        <div
          style={{
            position: "absolute",
            left: ripple.k.x - 22,
            top: ripple.k.y - 22,
            width: 44,
            height: 44,
            borderRadius: 44,
            border: `2px solid ${color.teal}`,
            opacity: 1 - ripple.p,
            transform: `scale(${0.4 + ripple.p * 0.8})`,
            zIndex: 50,
          }}
        />
      )}
      <svg width={26} height={30} viewBox="0 0 26 30" style={{ position: "absolute", left: x - 3, top: y - 2, zIndex: 51, filter: "drop-shadow(0 2px 3px rgba(0,0,0,0.25))" }}>
        <path d="M3 2 L3 24 L9 18.5 L13 27 L17 25.2 L13 16.8 L21 16.4 Z" fill="#111" stroke="#fff" strokeWidth={1.6} strokeLinejoin="round" />
      </svg>
    </>
  );
};

export const typed = (text: string, t: number, from: number, cps = 38) => text.slice(0, Math.max(0, Math.floor((t - from) * cps)));
