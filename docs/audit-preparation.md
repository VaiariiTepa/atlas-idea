# Journal d'audit préparatoire (phases 0–8)

## Phase 0 — référentiel
Base inspectée : commit 084930410e817972f8dda9aea43a084bbb612407. Note historique consultée : content/reprise-livrables.md dans l'historique, exigences conservées dans content/qualite-livrables.md. Aucun dossier historique complet ou ancien moteur indépendant retrouvé parmi les dépôts GitHub accessibles. Aucune preuve de parité; l'audit des anciens fichiers locaux ou archives reste un point ouvert. Ne pas recopier les anciens contenus.

| Domaine | Existant constaté | Cible / test |
|---|---|---|
| Catalogue | JSON vide, interface statique | Maintenir zéro; test de non-publication |
| Fiche | Texte et quatre lectures générées | Lectures indépendantes, faits reliés |
| Recherche | Sources URL, date, titre | Preuves exactes, registre, dédoublonnage, contre-preuves |
| Économie | Texte descriptif | Calculs XPF, scénarios, modèle modifiable |
| Technique | Essai/indicateur/risk textuels | Spécifications, contraintes et réception |
| Visuels | Illustration générale | Schémas et maquettes adaptés, contrôle rendu |
| Livrables | Export Markdown | PDF/XLSX/SVG/ZIP, manifestes et empreintes |
| Audit | Contrôles de structure | Contrôles métier, revue indépendante, refus de publication |
| Reprise | Instructions générales | Tâches, dépendances, états, résultats vérifiables |

Contrôle : comparaison du code et des exigences, sans inférer de résultat de terrain. Statut: référentiel disponible partiellement; blocage sur les anciens dossiers complets.

## Phase 1 — architecture
Séparation hors dépôt, contrat versionné, maturité distincte de l'autorisation, verrou temporaire de publication. Les tests de runtime et contrôles métier sont attendus dans les phases suivantes; ne pas confondre structure documentée et validation technique.

## Phases 2–3 — recherche et germination
Validateurs métier ajoutés. Tests Node 22 exécutés sur les trois modules sources correspondants: 6/6 réussis (sources synthétiques, preuves manquantes, URL dupliquées, normalisation, dates et liens inverses, alternatives/relations). Empreintes Git attendues : ab303a68470a92f8df4393eb0bcda08fd9e6ec4b, a12fe14e3d1b25caf1c2c3c7c43b967163623836, b18fd269ea076d516b36f2a07643c8a6976a6ee8. Contrôle structurel seulement; recherche réelle, capture réseau et vérification sémantique restent à réaliser après autorisation ou installation de l'outillage. Aucune idée ni source réelle ajoutée.

## Phase 4 — études
Noyau de calcul XPF et contrôles d'études/risques/essai ajoutés. 7/7 assertions arithmétiques et négatives exécutées sur les fonctions JavaScript avant sérialisation. Tests Node ajoutés mais non exécutés sur le dépôt complet. Modèle financier avancé, expertise locale et validation sémantique encore ouverts. Phase partielle.

## Réorientation Agent Native
Référentiel, 30 catégories, 15 rôles et 16 missions ajoutés au commit 05ab33f8ad0c68deaddc9febc8a7a41fb5421faa. Sept contrôles structurels effectués avant intégration : quantité et unicité des catégories, rôles connus, affectation unique, rôles des tâches, ordre acyclique, verrou. Aucun agent externe lancé, aucun dossier produit, aucune validation de qualité finale. Les anciennes validations sont des aides, non des moteurs de production obligatoires. Création du dépôt privé et test de bout en bout encore requis.

## Interface et garde de publication
Bibliothèque et téléchargements par fiche ajoutés, index vide et chemins publics strictement validés. Ancien générateur de catalogue remplacé par une garde minimale vérifiant les deux index, les registres vides et le répertoire public. Les tests unitaires de chemin et d'index sont présents. Exécution de la suite complète et rendu navigateur à vérifier; aucune publication ni donnée réelle. L'atelier privé est initialisé séparément.
