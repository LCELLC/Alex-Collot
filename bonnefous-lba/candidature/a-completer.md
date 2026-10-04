# À compléter

Ce sont les trous laissés volontairement : je n'avais pas l'information, ou ce n'est pas à moi de la fixer. Rien de tout ça n'apparaît dans la vidéo telle quelle.

## Avant d'envoyer la vidéo

**Intitulés exacts des certifications Basel Institute.** La vidéo dit « Lutte contre le blanchiment et le financement du terrorisme (AML/CTF) », « Analyse de SAR » et « Analyse de l'origine des fonds ». Il faut reprendre le libellé officiel de chaque certificat et vérifier que les trois sont obtenus, pas en cours. L'année n'est pas affichée ; à ajouter si vous voulez.

**Formation Bank of America (2026).** Le libellé exact du programme reste à fournir. J'ai écrit « Private banking et analyse de fonds » en interprétant « analyse de fond » comme « analyse de fonds ». À corriger si c'était autre chose.

**BBA, Nova Southeastern University.** L'année et la spécialisation, si vous voulez les afficher.

**Expérience chez Bonnefous Partners.** La vidéo dit seulement « administratif et archivage ». La période et le contexte (stage, mission, emploi) ne sont pas indiqués. Les associés le savent, mais un rappel en rendez-vous évitera toute imprécision.

**Certification ICAR.** Elle est citée seulement dans la voix off (« je compte aussi passer la certification ICAR »), comme convenu. Il reste à préciser l'intitulé exact et une échéance réaliste, si on vous la demande en rendez-vous.

**Coordonnées.** La carte de fin n'affiche que « Lucas ». Si la vidéo circule par e-mail, prévoir un mot d'accompagnement avec vos coordonnées, ou les ajouter dans `src/candidature/C7Close.tsx`.

## À préparer pour le rendez-vous

**La comparaison chiffrée détaillée.** La vidéo l'annonce, elle n'existe pas encore. Elle doit couvrir les trois options de la scène « Ce que coûte chaque option » : mandat externe, deux temps partiels ou deux embauches, compliance officer dédié. Inclure aussi le coût du suppléant et du renfort externe ponctuel. Avec des sources pour chaque montant (offres réelles, grilles salariales) ; aucun chiffre n'a été mis dans la vidéo.

**Projet d'accord écrit sur le logiciel.** Il doit fixer :
- à qui appartient le logiciel (code, données, documentation) ;
- ce que veut dire « hors de mon temps de travail » ;
- qui le maintient si vous partez ;
- où il est hébergé ;
- qui accède aux données clients.

**Projet d'accord écrit sur le Mac Studio.** Il doit couvrir :
- la mise à disposition et sa durée ;
- l'assurance ;
- ce qui se passe en cas de départ (la machine sort-elle de l'étude ? les données sont-elles effacées, et comment ?) ;
- qui administre l'accès, le chiffrement et les sauvegardes.

**L'IA locale.** Il faut définir :
- le choix du modèle open source et sa licence ;
- quels textes suisses seront chargés, et d'où ils viennent ;
- qui vérifie les réponses et comment c'est tracé ;
- une règle claire sur ce qu'on peut lui soumettre.

**Le nom du suppléant et de l'associé superviseur.** C'est aux associés de le décider. La vidéo propose seulement le principe.

**Le planning des premiers mois.** La vidéo ne date que l'échéance du 1er décembre 2026. Pour le reste, elle dit seulement « ensuite », sans délais. Un calendrier plus précis peut être préparé une fois l'OAR choisi.

## Production

**Enregistrer la voix.** Le texte est dans `voiceover.md`. Si votre lecture dépasse les timings, ajuster `src/candidature/script.json`, puis relancer `npm run voiceover:candidature` et `npm run build:candidature`.

**Musique.** Il n'y en a pas. À ajouter si vous le souhaitez, discrète, sous la voix.
