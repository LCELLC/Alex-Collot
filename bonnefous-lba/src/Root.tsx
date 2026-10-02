import "./index.css";
import React from "react";
import { Composition, Still } from "remotion";
import { useFontsReady } from "./lib/fonts";
import { DirectionBoard } from "./scenes/DirectionBoard";
import { StyleTest } from "./scenes/StyleTest";

const withFonts = <P extends object>(C: React.FC<P>): React.FC<P> => (props) => {
  useFontsReady();
  return <C {...props} />;
};

export const RemotionRoot: React.FC = () => (
  <>
    <Composition id="StyleTest" component={withFonts(StyleTest)} durationInFrames={150} fps={30} width={1920} height={1080} />
    <Still id="DirectionBoard" component={withFonts(DirectionBoard)} width={1920} height={1080} />
  </>
);
