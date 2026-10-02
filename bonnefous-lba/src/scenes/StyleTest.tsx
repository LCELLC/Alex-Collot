import React from "react";
import { AbsoluteFill, Sequence, useCurrentFrame } from "remotion";
import { Folio, Wordmark } from "../lib/Chrome";
import { FadeIn, LineUp, Rule, progress } from "../lib/motion";
import { color, font } from "../lib/theme";

const Date: React.FC = () => {
  const frame = useCurrentFrame();
  const drift = progress(frame, 0, 110) * -10;
  return (
    <AbsoluteFill style={{ background: color.paper, padding: "88px 120px" }}>
      <FadeIn at={4} rise={0}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline" }}>
          <Folio index="01" label="Ce qui change" />
          <Wordmark />
        </div>
      </FadeIn>

      <div style={{ position: "absolute", left: 112, top: 190, transform: `translateX(${drift}px)` }}>
        <div style={{ fontFamily: font.serif, color: color.ink, fontSize: 300, lineHeight: 0.86, letterSpacing: "-0.035em" }}>
          <LineUp at={10} duration={22}>
            1<sup style={{ fontSize: "0.38em", verticalAlign: "0.95em", marginLeft: 6, marginRight: 18 }}>er</sup> octobre
          </LineUp>
          <LineUp at={18} duration={22}>
            <span style={{ color: color.signal }}>2026</span>
          </LineUp>
        </div>
      </div>

      <div style={{ position: "absolute", left: 120, right: 120, top: 770 }}>
        <Rule at={40} color={color.ink} width="100%" thickness={1.5} />
      </div>

      <div style={{ position: "absolute", left: 120, top: 806, width: 980, fontFamily: font.sans, color: color.ink }}>
        <div style={{ fontSize: 44, lineHeight: 1.18, letterSpacing: "-0.018em", fontWeight: 420 }}>
          <LineUp at={52}>Depuis ce jour-là, une partie de nos mandats</LineUp>
          <LineUp at={58}>peut tomber sous la loi anti-blanchiment.</LineUp>
        </div>
      </div>

      <FadeIn at={80} style={{ position: "absolute", right: 120, top: 818, textAlign: "right" }}>
        <div style={{ fontFamily: font.serif, fontStyle: "italic", fontSize: 54, color: color.stone, lineHeight: 1 }}>
          Et on part de zéro.
        </div>
      </FadeIn>
    </AbsoluteFill>
  );
};

const Scale: React.FC = () => {
  const frame = useCurrentFrame();
  const counted = Math.round(1200 * progress(frame, 0, 26));
  return (
    <AbsoluteFill style={{ background: color.navy, padding: "88px 120px", color: color.paper }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline" }}>
        <Folio index="01" label="Notre taille" tone="paper" />
        <Wordmark tone="paper" />
      </div>

      <div
        style={{
          position: "absolute",
          left: 104,
          bottom: 150,
          fontFamily: font.serif,
          fontSize: 470,
          lineHeight: 0.8,
          letterSpacing: "-0.045em",
          fontVariantNumeric: "tabular-nums",
        }}
      >
        {counted >= 1000 ? `${Math.floor(counted / 1000)} ${String(counted % 1000).padStart(3, "0")}` : counted}
      </div>

      <div style={{ position: "absolute", right: 120, bottom: 168, width: 420, fontFamily: font.sans }}>
        <LineUp at={8} style={{ fontSize: 40, letterSpacing: "-0.015em", fontWeight: 460 }}>clients.</LineUp>
        <div style={{ height: 26 }} />
        <FadeIn at={18}>
          <Rule at={18} color="rgba(243,240,232,0.35)" width="100%" thickness={1} />
        </FadeIn>
        <div style={{ height: 22 }} />
        <div style={{ fontSize: 26, lineHeight: 1.45, color: "rgba(243,240,232,0.72)" }}>
          <LineUp at={22}>Plus de 40 collaborateurs.</LineUp>
          <LineUp at={27}>Trois fiduciaires.</LineUp>
        </div>
      </div>
    </AbsoluteFill>
  );
};

export const StyleTest: React.FC = () => (
  <AbsoluteFill>
    <Sequence durationInFrames={108}>
      <Date />
    </Sequence>
    {/* Coupe franche, pas de fondu enchaîné. */}
    <Sequence from={108}>
      <Scale />
    </Sequence>
  </AbsoluteFill>
);
