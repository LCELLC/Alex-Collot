import { useEffect, useState } from "react";
import { continueRender, delayRender } from "remotion";

const faces = [
  '300 100px "Inter Tight Variable"',
  '400 20px "Inter Tight Variable"',
  '600 20px "Inter Tight Variable"',
  '300 20px "Open Sans Variable"',
  '700 20px "Open Sans Variable"',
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
