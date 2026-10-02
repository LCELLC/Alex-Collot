import { useEffect, useState } from "react";
import { continueRender, delayRender } from "remotion";

const faces = [
  '400 100px "Instrument Serif"',
  'italic 400 100px "Instrument Serif"',
  '400 20px "Geist Variable"',
  '600 20px "Geist Variable"',
  '400 20px "Geist Mono Variable"',
];

export const useFontsReady = () => {
  const [handle] = useState(() => delayRender("fonts"));
  useEffect(() => {
    Promise.all(faces.map((f) => document.fonts.load(f)))
      .catch(() => undefined)
      .finally(() => continueRender(handle));
  }, [handle]);
};
