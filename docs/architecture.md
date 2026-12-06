# Architecture canonique — version 1

## Contrat
Le dépôt public ne contient que les scripts, modèles, schémas, contrôles et données publiques explicitement approuvées. Catalogue initial : zéro. Aucun agent ne doit lancer une germination réelle ni une publication sans autorisation de Vaiarii. Les exemples de test sont des fixtures synthétiques, jamais des propositions à publier.

Le dossier canonique privé est un JSON versionné conforme à schemas/idea.schema.json et aux validations métier. Les études, preuves, hypothèses, analyses et lectures dérivent du même registre de claims; les données financières sont exprimées en XPF. Les fichiers de sortie sont dérivés et ne sont jamais les sources de vérité. Un identifiant stable, une version semver, des identifiants de preuve et de fait distincts; relations typées, pas de parenté forcée.

## Séparation
- Racine publique : assets/, data/, docs/, index.html. Le dossier data/catalogue.json demeure vide.
- Moteurs et tests : scripts/, schemas/, templates/, tests/, workflows/, .github/.
- Entrées réelles et archives : dossier privé HORS dépôt et HORS document root Apache; ne jamais les ajouter au Git public. .gitignore et .htaccess sont une défense complémentaire, pas un substitut à cette séparation.
- Sorties intermédiaires : également hors dépôt; un futur export public doit passer un contrôle de divulgation et une autorisation distincte.
- Aucun appel API requis pour l'affichage public. Le moteur de production tourne localement (Node 22+; outils de rendu documentés).

## États indépendants
Maturité du projet: explore, review, framed, field, measured. Qualité documentaire: draft, corrections, reviewed, blocked. Autorisation de publication: false pendant toutes les phases préparatoires. Le stade field/measured impose des observations, dates, responsable et revue distincte; une simulation ne constitue jamais un résultat de terrain.

## Contrats de version et reprise
Un changement de données invalide les livrables et les contrôles calculés sur l'ancienne empreinte. Le manifeste contient les empreintes et versions. La qualité est contrôlée par type de dossier et par stade, jamais par note moyenne. Les entrées doivent rester lisibles sans fournisseur IA.
