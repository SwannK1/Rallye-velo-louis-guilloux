# Reconstruction contrôlée — 9 septembre 2026

Ce projet a été reconstruit dans un nouveau dossier à partir du worktree métier et des objets lisibles de l'ancien dépôt endommagé. Aucun élément de l'ancien `.git` n'a été copié.

## Sources retenues

- Le worktree actuel est la source prioritaire pour tous les fichiers encore présents.
- `app/globals.css` correspond au blob tardif `7aba0d707cf9546d8301af8ff7012b8c2bf920eb`.
- `app/layout.tsx` provient du blob antérieur `6eaa195bcc46cbfdaec537108f092cd3b4cbed4b`. La version tardive attendue `e07ab06833022d28619840921f8997f42ad250e2` est irrécupérable.
- Les routes chronologie, parcours après-midi et partenaires, ainsi que `Card`, `Footer`, `RouteDivider`, `structuredData`, `chronologie.ts` et `partenaires.ts`, proviennent de blobs récupérés et vérifiés par SHA.
- Neuf assets absents du worktree ont été réintégrés depuis leurs contenus exacts : cinq depuis les objets lisibles, puis quatre depuis le déploiement public. Les quatre téléchargements correspondent exactement aux SHA forensiques attendus.
- La route `/programme`, absente localement et sans blob lisible, a été reconstruite à partir du contenu rendu par le déploiement public encore accessible.

## Reconstructions fonctionnelles

Les contenus exacts des composants `Button`, `JsonLd` et `HeritageImage` étaient absents. Des équivalents fonctionnels minimaux ont été recréés en respectant leurs interfaces d'utilisation et sans modifier les textes éditoriaux.

## Éléments non récupérés

- version tardive exacte de `app/layout.tsx` ;
- source TSX exacte de la route `/programme` (le contenu rendu a été préservé) ;
- versions tardives exactes de `lib/data/chronologie.ts` et de plusieurs composants ;

Les fichiers `lib/data/etapes 2.ts`, `lib/data/partenaires 2.ts` et `app/etapes/[slug]/page 2.tsx` ont été comparés à leurs homologues canoniques lors de la stabilisation post-récupération. Ils n'étaient importés nulle part et ne contenaient aucun travail métier absent des versions canoniques, plus récentes et plus complètes. Ces trois doublons obsolètes ont donc été retirés du seul dépôt reconstruit.

Le worktree contient toujours les passages relatifs aux réfugiés espagnols. Aucun artefact disponible ne démontre que leur suppression avait été finalisée ; aucune réécriture éditoriale n'a donc été effectuée.
