// Relevé sur une capture de bonnefouspartners.ch (blanc, gris des cartes, noir, teal).
// La police du site n'est pas identifiée : Inter Tight la remplace.
export const color = {
  paper: "#FFFFFF",
  mist: "#EDEDED",
  mist2: "#F6F6F6",
  ink: "#000000",
  graphite: "#565655",
  stone: "#8A8A89",
  rule: "#E2E2E2",
  teal: "#009BAB",
  tealSoft: "#E6F5F7",
  tealLine: "#C2E7EB",
  tealDeep: "#00707C",
  alert: "#C23B2A",
  alertSoft: "#FBECEA",
  wait: "#B9800F",
  waitSoft: "#FBF3E2",
  ok: "#2E7D5B",
  okSoft: "#E8F3ED",
} as const;

export const font = {
  sans: '"Inter Tight Variable", system-ui, sans-serif',
  logo: '"Open Sans Variable", sans-serif',
  mono: '"Geist Mono Variable", ui-monospace, monospace',
} as const;

export const FPS = 30;
export const sec = (s: number) => Math.round(s * FPS);
