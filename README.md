# Atlas des idées · IDÉE-LAB

Catalogue d’idées et atelier d’exploration pour la Polynésie française. La version XAMPP s’ouvre sur [localhost/IDEE-LAB](http://localhost/IDEE-LAB/).

## Contenu

- Un catalogue initialement vide, prêt à recevoir de nouvelles propositions.
- Une fiche par idée, quatre lectures, recherche, filtres, favoris locaux et exports Markdown.
- Atelier de cadrage avec quatre voies et canevas téléchargeable.
- [Protocole de production et de publication](docs/protocole.md).
- Illustration de couverture originale représentant un atoll non identifié.

Le site est statique. Apache sert les pages, sans base de données ni clé. Les thèmes clair et sombre utilisent un seul système de composants inspiré de Material 3 Expressive.

## Modifier le catalogue

Ajouter des fiches et des compléments comme décrit dans le protocole, puis exécuter avec Node.js 22 ou supérieur.

```text
node scripts/publier.mjs
node scripts/publier.mjs --check
node --test scripts/catalogue.test.mjs
```

Sur XAMPP, les dossiers **content** et **scripts** sont bloqués depuis le site par la configuration Apache. Les fichiers publics se trouvent dans **assets**, **data**, **docs** et la racine HTML. La route historique **index-dashboard.html** redirige vers l’accueil.

## Refonte préparatoire
- [Architecture canonique](docs/architecture.md)
- [Audit et état des phases](docs/audit-preparation.md)

Le catalogue est verrouillé à zéro pendant la préparation. Les dossiers de travail restent hors du dépôt public.
