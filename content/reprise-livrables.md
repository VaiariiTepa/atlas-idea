# Reprise IDEE-LAB : qualité des livrables

## Objectif validé par Vaiarii

Faire aussi bien ou mieux que l’ancienne version, autant en couverture des livrables qu’en qualité et utilité. La version visée est l’Atlas local dans C:\xampp\htdocs\IDEE-LAB, dépôt atlas-idea, pas le prototype cloud IDEE-LAB Ultime. Conserver le site statique sans base de données et ses quatre lectures. Une fiche publique présente l’idée ; elle ne remplace pas son dossier.

## Point de départ et ordre de reprise

1. Lire docs/protocole.md et inventorier un dossier de référence complet de l’ancien IDEE-LAB (archives ou sauvegarde). Noter le chemin ou la version d’origine et relever, pour chaque livrable, son rôle, son format et les preuves qu’il apporte. Comparer ligne à ligne ancien / nouveau / écart / test. Si l’archive manque, signaler la limite et ne pas déclarer la parité acquise.
2. Prendre une graine existante comme pilote : « Une bibliothèque d’outils de quartier » (bibliotheque-outils-quartier). La fiche est exploratoire : quatre lectures, export Markdown et impression, mais aucune source attachée ni validation terrain. Le prêt est une hypothèse à comparer à l’existant, à la location et à un service mobile.
3. Définir une liste de contrôle versionnée par stade. Exiger le même processus sur chaque dossier ; ne pas exiger de faux résultats terrain d’une idée exploratoire. Faire relire le dossier pilote et vérifier les exports avant de proposer un traitement en série. Cette note ne lance aucune nouvelle germination ni publication. La série des 20 reste à l’arrêt ; à sa reprise, varier les domaines des idées mères.

## Contenu du dossier cible

- Un PDF de germination : besoin local, origine, sources datées, options écartées et raisons, hypothèses, risques, critères de décision et étapes suivantes.
- Quatre livrables réellement différents : guide citoyen, note de décision institutionnelle, dossier économique pour les financeurs, cahier des charges et protocole d’essai pour l’équipe technique. Ils doivent partager les mêmes faits sans répéter le même texte.
- Estimations en F CFP avec hypothèses et fourchettes, dépenses initiales et récurrentes, scénarios et seuils. Rendre les calculs contrôlables. Marquer les coûts inconnus plutôt que d’en inventer.
- Livrables visuels adaptés à l’idée : maquette ou parcours d’usage, schéma de fonctionnement, graphiques comparatifs et financiers si les données le permettent. Ajouter l’arbre mère → enfants → petits-enfants uniquement lorsque les relations sont réelles et documentées.
- Sources et contre-preuves liées aux affirmations ; plan d’essai avec responsable, mesure avant/après, seuil de réussite et règle d’arrêt. Séparer faits, hypothèses, estimations et résultats.
- Un index ou manifeste par idée : version, stade, fichiers, sources, état de relecture et éléments manquants. Séparer les brouillons et pièces privées des exports destinés au catalogue.

## Vérification avant de dire « complet »

Comparer au dossier de référence de l’ancienne version ; contrôler liens, cohérence des quatre lectures, chiffres et unités, affichage et lisibilité PDF/mobile, qualité des visuels et reproductibilité. Un fichier présent, mais vide, générique ou sans justification, ne compte pas. Si le catalogue est modifié ensuite : node scripts/publier.mjs --check et node --test scripts/catalogue.test.mjs. Ne pas publier sur la seule base de ces tests.
