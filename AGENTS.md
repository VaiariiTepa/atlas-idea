# ATLAS IDEA — Instructions des agents

## Point d'entrée obligatoire
1. Lire [Agent Native](docs/agent-native.md), [charte qualité](referentiel/charte-qualite.md), [contrat des 30 livrables](referentiel/contrat-livrables.json), [workflow](workflows/production.md), [missions](workflows/production.json) et [reprise](workflows/reprise.md).
2. Identifier la mission autorisée, les capacités réelles, les dépendances et la règle d'acceptation; lire le fichier de rôle dans agents/. Ne pas exécuter un workflow simplement parce qu'il est présent.
3. Pendant la préparation, rester sur l'infrastructure et les fixtures techniques isolées. Catalogue à zéro. Aucun pilote, aucune idée réelle, aucune réimportation, aucune publication avant décision explicite de Vaiarii. Ne pas contourner le verrou de publication.
4. Les dossiers réels, pièces, logs et audits de production appartiennent à un espace privé distinct. Le dépôt public ne contient que référentiels, modèles, site et livrables expressément approuvés.
5. Produire via outils disponibles, sans moteur de génération permanent imposé. Les scripts existants sont des contrôles déterministes utiles, non des producteurs intellectuels. Documenter les outils et tests réellement exécutés; transmettre si une capacité manque.
6. Appliquer une revue distincte de l'auteur, traiter les anomalies et garder les traces de validation. Une validation automatique ne remplace ni l'audit sémantique ni le feu vert humain.
7. Conserver le site statique, Material 3 Expressive, les thèmes clair/sombre et l'accessibilité. Après modification du site, contrôler le catalogue vide et exécuter les tests du README.
