# Notes à vérifier

Tout ce qui suit a été laissé hors de la vidéo, ou formulé avec prudence, parce que je n'ai pas pu le confirmer sur un texte officiel. Les points juridiques sont à faire relire par l'OAR et par notre conseil avant toute diffusion, même interne.

## Points juridiques

**Seuils du caractère professionnel (art. 12f OBA révisée).** La vidéo affiche « plus de 50 000 CHF de produit brut par an, ou plus de 20 clients ou actes juridiques par an », avec la mention « à confirmer dans le texte de l'ordonnance et avec notre OAR ». Il faut vérifier le texte final de l'article, et surtout le mode de calcul. Le seuil s'apprécie-t-il par fiduciaire, par entité juridique ou par groupe ? Compte-t-on seulement les prestations dans le champ, ou tout le chiffre d'affaires du mandat ? L'année est-elle civile ou glissante ?

**« Aucun délai transitoire » au 1er octobre 2026.** Repris tel quel du brief. Il reste à vérifier les dispositions transitoires, en particulier pour les relations d'affaires existantes. Doit-on identifier rétroactivement les clients déjà en portefeuille ? Si oui, dans quel délai, et pour quels mandats ?

**L'échéance du 1er décembre 2026.** La vidéo dit « dépôt de la demande d'affiliation à un OAR reconnu », et la voix off « c'est pour le 1er décembre ». À confirmer : est-ce une date limite de dépôt (« au plus tard ») ? Peut-on continuer les prestations concernées pendant l'examen de la demande ? Que se passe-t-il si la demande n'est pas déposée ?

**Liste des prestations « conseillers ».** Reprise mot pour mot du brief. Plusieurs termes restent à vérifier dans la loi et l'ordonnance :
- la définition de « société non opérationnelle » ;
- si « sociétés étrangères » vise toutes les sociétés étrangères ou seulement les non opérationnelles ;
- la portée exacte de « apports et distributions en leur faveur » ;
- le rattachement de la domiciliation de plus de 6 mois (catégorie « conseillers » ou disposition séparée), et ses conditions.

**Activités déjà soumises aujourd'hui.** C'est le point à vérifier en premier. Certaines de nos fiduciaires relèvent peut-être déjà de la LBA en tant qu'intermédiaire financier, indépendamment de la révision : paiements effectués pour des clients, procurations sur des comptes de clients, gestion de fortune, fonction d'organe dans des sociétés de domicile. Si c'est le cas, l'absence d'affiliation à un OAR est un sujet antérieur au 1er octobre 2026. La vidéo part du principe, donné dans le brief, que nous ne sommes rattachés à aucun OAR et qu'il n'y a pas de dispositif en place.

**Communication au MROS.** Le brief et la vidéo listent la communication au MROS en cas de soupçon parmi les obligations. À confirmer : régime exact applicable aux conseillers (obligation ou droit de communiquer, critères du soupçon fondé), articulation avec le secret professionnel, canal de transmission. Dans le logiciel, l'écran MROS est un brouillon interne. Il ne présuppose aucun mode de transmission officiel.

**Sanctions et embargos.** La vidéo cite seulement « respect des sanctions (loi sur les embargos) ». Le contrôle quotidien des listes montré dans le logiciel est un choix de conception du produit, pas une exigence légale identifiée.

**Contrôle par une société d'audit externe, à nos frais.** Repris du brief. La fréquence, le périmètre et le coût dépendent de l'OAR. À vérifier une fois l'OAR choisi.

**LTPM et registre de transparence.** La vidéo dit : « 2 ans si les ayants droit sont déjà inscrits au registre du commerce comme associés ou organes », et « échelonnés » pour les autres sociétés. Les durées échelonnées ne sont volontairement pas affichées. À vérifier : la formulation exacte des cas visés (associés de Sàrl, membres d'organes, etc.), les délais précis, et l'autorité qui tient le registre (volontairement non nommée).

**Déclaration UBO.** La vidéo dit seulement que la déclaration signée, l'inscription au registre et l'analyse de risque LBA sont trois choses différentes. Elle ne dit pas si la déclaration reste exigée au titre de la LBA pour nos mandats dans le champ. À préciser avec l'OAR.

**Le compliance officer.** La vidéo le présente partout comme une recommandation de pratique et de gestion du risque, jamais comme une obligation légale. Plusieurs points sont à valider avec l'OAR choisi :
- exige-t-il un responsable LBA désigné ?
- avec quelles qualifications et quelle formation ?
- le cumul avec des fonctions opérationnelles est-il admis ?
- la fonction peut-elle être externalisée, et dans quelles limites ?

Les appréciations du comparatif (charge, coût relatif, risque) sont des jugements de gestion, pas des données.

**Dates de procédure.** Adoption par le Parlement le 26 septembre 2025 et fixation de l'entrée en vigueur par le Conseil fédéral le 12 juin 2026 : repris du brief, à recouper avec le communiqué du Conseil fédéral.

## Points de production

**Compteur avant le 1er décembre.** Il est calculé à partir de la date de présentation, passée en paramètre (`asOf`, par défaut le 2026-10-02, soit 60 jours). Si la réunion a lieu un autre jour : `npx remotion render Main out/bonnefous-lba.mp4 --props='{"asOf":"2026-10-15"}'`.

**Chiffres du logiciel.** Tous les chiffres des écrans (78 %, 14 dossiers à risque élevé, 31/43 formés, CHF 1,8 mio, etc.) sont fictifs. Le tableau de bord porte la mention « données de démonstration », et chaque écran affiche « Données fictives ». Je n'ai mis aucun chiffre qui ressemble à une estimation de notre portefeuille réel.

**Noms fictifs.** Les Tilleuls Immobilier SA, Calèche Participations SA, Marbrerie Ostinelli SA, Brévine Holding SA, Atelier Lumen Sàrl, Arlaud & Fils SA, Hôtel du Pré-Vert Sàrl, Claire Duverney, Miklós Varga, Nora Castella, Léa Fontannaz, J. Reber, M. Siffert. Ces noms ont été inventés. Avant diffusion, il faut vérifier qu'aucun ne correspond à un client ou à un collaborateur réel (fichier clients, Zefix). La correspondance sanctions « Miklós Varga » est présentée comme un faux positif. Il ne faut pas qu'elle puisse viser quelqu'un d'existant.

**Charte graphique.** Les couleurs ont été relevées sur une capture du site : blanc, gris #EDEDED, noir, teal #009BAB, gris texte #565655. La police du site n'a pas pu être identifiée ; Inter Tight la remplace. Le logo bf+p est recomposé en typo (Open Sans), faute de fichier source. Il faut remplacer par le SVG officiel et la police de la charte si on les obtient. Tout passe par `src/lib/theme.ts` et `src/lib/Chrome.tsx`.

**Nom du logiciel.** « Vigie » est un nom de travail. Il apparaît dans `src/scenes/S8Software.tsx`, `src/app/Frame.tsx` et `src/voiceover.json`.
