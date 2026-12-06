# Exécution par agents

1. Lire AGENTS.md, le contrat et production.json. Vérifier la décision propriétaire: sans feu vert du pilote, rester en mode préparation, ne pas créer de dossier réel.
2. Vérifier un espace privé distinct, les permissions, les outils disponibles (web, fichiers, rendu PDF, tableur, présentation, multimodal, terminal). Ne jamais copier les données privées sur le dépôt public.
3. Copier le plan de missions dans l'espace privé. Affecter les tâches à des agents capables de réaliser les formats attendus. Si l'environnement ne permet pas de sous-agents, les rôles sont effectués séquentiellement et les audits indépendants transmis à un autre agent/session.
4. Une seule branche/issue par tâche ou lot cohérent; réserver les fichiers, noter le SHA d'entrée et les dépendances. Ne pas écraser une tâche parallèle. Le responsable de consolidation fusionne après relecture.
5. Exécuter les tâches prêtes; laisser les preuves des opérations, sorties, tests et limitations. Ne jamais simuler une exécution ni appeler une tâche terminée simplement parce qu'un fichier existe. T03 peut commencer une fois le corpus initial accessible; des lacunes rouvrent T02/T04.
6. Tout changement canonique rend obsolètes les livrables qui en dérivent. Réviser les dépendances et réexécuter les contrôles concernés. Si une limite persiste, statut blocked et action requise; pas de boucle infinie.
7. Avant T14, consolider chiffres et textes. T14 enregistre défauts, gravité, propriétaire, preuves, corrections et résultat de nouvelle revue. Si un auteur a réalisé plusieurs rôles, un autre agent ou une personne contrôle les productions.
8. T15 inventorie chaque catégorie. T16 prépare l'archive seulement après audit; le ZIP n'est pas inclus dans son propre manifeste interne. Enregistrer son empreinte dans un inventaire externe. Aucun transfert public tant que publication_authorized est faux.

## États
blocked, pending, ready, running, produced, reviewing, corrections, verified. verified exige des preuves de revue et contrôles exécutés, pas une déclaration d'intention. Un changement de version invalide les validations dépendantes. Le plan est un contrat lisible et exécutable par des agents outillés, pas un planificateur autonome ni un ordonnanceur actif.
