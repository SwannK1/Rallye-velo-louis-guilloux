# Comparaison finale avec la récupération

Audit effectué le 9 septembre 2026 à partir de `IMPORTANT-FILES.tsv` et des 47 chemins importants uniques qu'il recense.

## Résultat

- **INTÉGRÉ** : tous les chemins canoniques récupérables présents dans la cartographie forensique.
- **DUPLICATE** : `layout.tsx`, `globals.css`, `data/chronologie.ts`, `data/etapes.ts`, `data/oeuvres.ts`, `data/partenaires.ts`. Ces six chemins sont des vues relatives de sous-arbres ; leurs emplacements canoniques `app/layout.tsx`, `app/globals.css` et `lib/data/*` sont présents.
- **INCOMPLET** : `app/layout.tsx`, car le dernier blob référencé `e07ab06833022d28619840921f8997f42ad250e2` reste absent ; une version antérieure exacte et fonctionnelle a été intégrée.
- **IRRÉCUPÉRABLE** : les sources exactes tardives de `components/Button.tsx`, `components/JsonLd.tsx`, `components/HeritageImage.tsx` et `app/programme/page.tsx`. Des équivalents fonctionnels ont été reconstruits ; pour `/programme`, le contenu public rendu a servi de référence.
- **OBSOLETE — RÉSOLU** : `lib/data/etapes 2.ts`, `lib/data/partenaires 2.ts` et `app/etapes/[slug]/page 2.tsx` ont été comparés en détail. Ils n'étaient importés nulle part et leurs homologues canoniques sont plus récents et plus complets ; les doublons ont été supprimés du dépôt reconstruit.
- **À EXAMINER** : aucun doublon restant dans ce groupe.

Aucun fichier important récupérable n'est absent du projet reconstruit sans classification.
