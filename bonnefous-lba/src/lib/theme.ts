// Palette provisoire : bonnefouspartners.ch n'a pas pu être lu depuis l'environnement de build.
// À remplacer par les valeurs de la charte dès qu'on les a.
export const color = {
  paper: "#F3F0E8",
  paper2: "#EBE6DA",
  ink: "#15171C",
  navy: "#1B2B44",
  stone: "#8C877C",
  rule: "#D8D2C4",
  signal: "#B8432B",
  ok: "#2E6B4E",
  wait: "#B07A22",
} as const;

export const font = {
  serif: '"Instrument Serif", Georgia, serif',
  sans: '"Geist Variable", system-ui, sans-serif',
  mono: '"Geist Mono Variable", ui-monospace, monospace',
} as const;

export const FPS = 30;
export const sec = (s: number) => Math.round(s * FPS);
