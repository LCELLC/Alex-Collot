import "./index.css";
import React from "react";
import { Composition } from "remotion";
import { useFontsReady } from "./lib/fonts";
import { Main, TOTAL_FRAMES, type MainProps } from "./Main";
import { S1Hook } from "./scenes/S1Hook";
import { S2Texts } from "./scenes/S2Texts";
import { S3Metier } from "./scenes/S3Metier";
import { S4Concerne } from "./scenes/S4Concerne";
import { S5Calendrier } from "./scenes/S5Calendrier";
import { S6Registre } from "./scenes/S6Registre";
import { S7Officer } from "./scenes/S7Officer";
import { S8Software } from "./scenes/S8Software";
import { S9End } from "./scenes/S9End";
import script from "./voiceover.json";
import { Opening, OpeningTeaser } from "./candidature/Opening";
import { Candidature, CANDIDATURE_FRAMES } from "./candidature/Candidature";

const withFonts = <P extends object>(C: React.FC<P>): React.FC<P> => {
  const Wrapped: React.FC<P> = (props) => {
    useFontsReady();
    return <C {...props} />;
  };
  return Wrapped;
};

// Date de la présentation : sert au compteur avant le 1er décembre. À passer avec --props au besoin.
const defaultProps: MainProps = { asOf: "2026-10-02" };

const singles: [string, React.FC<MainProps>][] = [
  ["S1-accroche", () => <S1Hook />],
  ["S2-deux-textes", () => <S2Texts />],
  ["S3-notre-metier", () => <S3Metier />],
  ["S4-concerne", () => <S4Concerne />],
  ["S5-calendrier", ({ asOf }) => <S5Calendrier asOf={asOf} />],
  ["S6-registre", () => <S6Registre />],
  ["S7-compliance-officer", () => <S7Officer />],
  ["S8-logiciel", () => <S8Software />],
  ["S9-fin", () => <S9End />],
];

export const RemotionRoot: React.FC = () => (
  <>
    <Composition id="Main" component={withFonts(Main)} durationInFrames={TOTAL_FRAMES} fps={30} width={1920} height={1080} defaultProps={defaultProps} />
    <Composition id="Candidature" component={withFonts(Candidature)} durationInFrames={CANDIDATURE_FRAMES} fps={30} width={1920} height={1080} />
    <Composition id="Candidature-ouverture" component={withFonts(Opening)} durationInFrames={900} fps={30} width={1920} height={1080} />
    <Composition id="Candidature-apercu-10s" component={withFonts(OpeningTeaser)} durationInFrames={300} fps={30} width={1920} height={1080} />
    {singles.map(([id, C], i) => (
      <Composition
        key={id}
        id={id}
        component={withFonts(C)}
        durationInFrames={Math.round(script.scenes[i].duration * 30)}
        fps={30}
        width={1920}
        height={1080}
        defaultProps={defaultProps}
      />
    ))}
  </>
);
