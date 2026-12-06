# Installation du dépôt privé Agent Native

Statut : à créer par le propriétaire ou un agent disposant du droit de création de dépôt. Nom proposé : atlas-idea-workspace. Ne jamais utiliser une branche d'un dépôt public pour des données privées. Vérifier visibilité PRIVATE avant tout transfert. Créer le dépôt vide (sans import d'anciennes idées) puis y ajouter uniquement les modèles et instructions nécessaires. Enregistrer le SHA du référentiel public autorisé.

Structure proposée :
- AGENTS.md (lecture du référentiel public versionné, autorisations et règles de confidentialité)
- pilotage/ (tâches, décisions, états, blocages, rapports de reprise)
- dossiers/ (vide jusqu'au feu vert du pilote; un dossier canonique par idée)
- livrables/ (sorties privées, contrôlées)
- audits/ (preuves des contrôles et corrections)

Utiliser Issues/PR privés pour la coordination; Projects facultatif. Les gros fichiers ou documents à droits restreints peuvent résider hors Git, avec références et empreintes dans le dépôt privé. Ne pas stocker de clés, secrets ou données non nécessaires même en privé. Aucune création de dépôt ou génération de dossier n'est présumée effectuée par cette note.
