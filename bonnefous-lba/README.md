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
