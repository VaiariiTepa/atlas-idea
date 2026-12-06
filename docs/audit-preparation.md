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
