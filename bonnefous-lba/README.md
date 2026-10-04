# Bonnefous Partners · vidéo interne LBA

Cinq minutes en motion design pour la réunion d'équipe. On y parle de la LBA révisée, de la LTPM et du compliance officer. Le projet est fait avec Remotion (React + TypeScript) et exporte du 1920×1080 à 30 i/s.

```bash
npm install
npm start            # Remotion Studio, chaque scène est aussi disponible seule
npm run build        # out/bonnefous-lba.mp4
npm run voiceover    # régénère voiceover.md et bonnefous-lba.srt
```

Le texte et les timings de la voix off vivent dans `src/voiceover.json`. Les scènes s'en servent pour leur durée, et le script d'export en tire le .md et le .srt. Pour changer une phrase ou décaler une scène, c'est donc ce fichier qu'on modifie.

La date de présentation pilote le compteur avant le 1er décembre. Par défaut, c'est le 2 octobre 2026 :

```bash
npx remotion render Main out/bonnefous-lba.mp4 --props='{"asOf":"2026-10-15"}'
```

Organisation : `src/scenes/` contient une scène par fichier. `src/app/` contient les écrans du logiciel fictif (Tailwind), avec des données entièrement inventées. Les couleurs, les polices et le logo provisoire sont dans `src/lib/theme.ts` et `src/lib/Chrome.tsx`.

Avant diffusion, lire `notes-a-verifier.md`.

## Candidature de Lucas (2:59)

C'est une deuxième vidéo, dans le même projet et avec les mêmes composants. Composition `Candidature`, coupes sèches entre les scènes.

```bash
npm run build:candidature       # out/candidature-lucas.mp4
npm run voiceover:candidature   # candidature/voiceover.md et .srt
```

Les scènes sont dans `src/candidature/`, et les textes et timings dans `src/candidature/script.json`. Avant envoi, lire `candidature/a-completer.md` et `candidature/notes-a-verifier.md`.
