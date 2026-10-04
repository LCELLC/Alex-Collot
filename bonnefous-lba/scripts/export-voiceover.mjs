// Génère voiceover.md et bonnefous-lba.srt depuis src/voiceover.json (même source que la vidéo).
import fs from "node:fs";

// Usage : node scripts/export-voiceover.mjs [source.json] [sortie.md] [sortie.srt]
const root = new URL("../", import.meta.url);
const [src = "src/voiceover.json", mdOut = "voiceover.md", srtOut = "bonnefous-lba.srt"] = process.argv.slice(2);
const doc = JSON.parse(fs.readFileSync(new URL(src, root), "utf8"));
const { scenes } = doc;

const pad = (n, w = 2) => String(n).padStart(w, "0");
const clock = (s) => `${Math.floor(s / 60)}:${pad(Math.floor(s % 60))}`;
const srtTime = (s) => {
  const ms = Math.round(s * 1000);
  return `${pad(Math.floor(ms / 3_600_000))}:${pad(Math.floor(ms / 60_000) % 60)}:${pad(Math.floor(ms / 1000) % 60)},${pad(ms % 1000, 3)}`;
};
const precise = (s) => `${Math.floor(s / 60)}:${(s % 60).toFixed(1).padStart(4, "0")}`;

// Une ligne de sous-titre ne dépasse pas ~42 caractères ; au-delà on coupe le cue en morceaux.
const split = (text, start, end) => {
  const sentences = text.match(/[^.!?…]+[.!?…»]*\s*/g)?.map((x) => x.trim()).filter(Boolean) ?? [text];
  const chunks = [];
  let cur = "";
  for (const s of sentences) {
    if (cur && (cur + " " + s).length > 84) {
      chunks.push(cur);
      cur = s;
    } else cur = cur ? `${cur} ${s}` : s;
  }
  if (cur) chunks.push(cur);
  // Une phrase trop longue pour deux lignes est coupée en deux moitiés équilibrées,
  // de préférence après une virgule.
  const halve = (c) => {
    if (c.length <= 84) return [c];
    const words = c.split(" ");
    let best = 1;
    let score = Infinity;
    for (let i = 1; i < words.length; i++) {
      const a = words.slice(0, i).join(" ");
      const sc = Math.abs(a.length - c.length / 2) - (/[,:;]$/.test(a) ? 25 : 0);
      if (sc < score) {
        score = sc;
        best = i;
      }
    }
    return [...halve(words.slice(0, best).join(" ")), ...halve(words.slice(best).join(" "))];
  };
  const fitted = chunks.flatMap(halve);
  chunks.splice(0, chunks.length, ...fitted);
  const total = chunks.reduce((n, c) => n + c.length, 0);
  let t = start;
  return chunks.map((c) => {
    const d = ((end - start) * c.length) / total;
    const piece = { start: t, end: t + d - 0.05, text: wrap(c) };
    t += d;
    return piece;
  });
};

const wrap = (text) => {
  if (text.length <= 42) return text;
  const words = text.split(" ");
  let best = text;
  let bestGap = Infinity;
  for (let i = 1; i < words.length; i++) {
    const a = words.slice(0, i).join(" ");
    const b = words.slice(i).join(" ");
    const gap = Math.abs(a.length - b.length) - (/[,.:;]$/.test(a) ? 12 : 0);
    if (gap < bestGap && a.length <= 52 && b.length <= 52) {
      best = `${a}\n${b}`;
      bestGap = gap;
    }
  }
  return best;
};

let srt = "";
let n = 1;
for (const sc of scenes) {
  for (const [a, b, text] of sc.cues) {
    for (const p of split(text, sc.start + a, sc.start + b)) {
      srt += `${n++}\n${srtTime(p.start)} --> ${srtTime(p.end)}\n${p.text}\n\n`;
    }
  }
}

const total = scenes.reduce((s, x) => s + x.duration, 0);
const words = scenes.flatMap((s) => s.cues.map((c) => c[2])).join(" ").split(/\s+/).length;
let md = doc.intro
  ? `# ${doc.title}\n\n${doc.intro.replace("{duree}", clock(total)).replace("{mots}", String(words))}\n\n`
  : `# Voix off · LBA révisée, LTPM et compliance officer

Texte à lire par-dessus la vidéo (${clock(total)}, ${words} mots). Les timings sont ceux du montage : chaque réplique démarre au moment indiqué, la scène suivante commence à l'heure écrite dans son titre.

Rythme visé : posé, comme entre collègues. Quelques répliques sont serrées (signalées par ⏱). Si ça ne passe pas, on coupe un mot plutôt que de presser la lecture. Les sous-titres équivalents sont dans \`bonnefous-lba.srt\`.

Prononciation : LBA « èl-bé-a », LTPM « èl-té-pé-èm », OAR « o-a-èr », MROS « èm-ross », OBA « o-bé-a ».

`;
for (const sc of scenes) {
  md += `## ${clock(sc.start)} – ${clock(sc.start + sc.duration)} · ${sc.title}\n\n`;
  for (const [a, b, text] of sc.cues) {
    const rate = text.split(/\s+/).length / (b - a);
    md += `**${precise(sc.start + a)}**${rate > 3.4 ? " ⏱" : ""}  \n${text}\n\n`;
  }
}
md += `---\n\nGénéré depuis \`${src}\`. Pour changer un texte ou un timing, modifier ce fichier JSON, puis relancer la commande et le rendu.\n`;

fs.writeFileSync(new URL(mdOut, root), md);
fs.writeFileSync(new URL(srtOut, root), srt);
fs.mkdirSync(new URL("out/", root), { recursive: true });
fs.writeFileSync(new URL(`out/${srtOut.split("/").pop()}`, root), srt);
console.log(`${mdOut}, ${srtOut} : ${n - 1} sous-titres, ${words} mots, ${clock(total)}`);
