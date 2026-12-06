# Atlas des idées · IDÉE-LAB — Agent Native

Catalogue et laboratoire d'innovation pour la Polynésie française. Site statique XAMPP : localhost/IDEE-LAB/. Catalogue actuellement vide; aucune idée ni publication autorisée.

## Démarrage pour un agent IA
Lire [AGENTS.md](AGENTS.md), [architecture Agent Native](docs/agent-native.md), [contrat de livrables](referentiel/contrat-livrables.json), [workflow de production](workflows/production.md) et [reprise](workflows/reprise.md). Les rôles sont dans agents/, les modèles dans templates/. Le plan JSON est déclaratif; il ne démarre pas d'agents automatiquement.

## Contrôles techniques
Node.js 22 ou supérieur. Les commandes de contrôle sont des aides reproductibles, et non un moteur de génération de dossiers.

```sh
node scripts/publier.mjs --check
node --test scripts/catalogue.test.mjs tests/*.test.mjs
```

Les dossiers internes sont bloqués par Apache; le dépôt Git lui-même reste public. Utiliser l'[espace privé distinct](docs/espace-prive.md) avant toute production réelle. Le [journal d'audit](docs/audit-preparation.md) documente les validations et limites. Le protocole éditorial reste dans docs/protocole.md.

Bibliothèque publique : [contrat de diffusion](docs/publications.md). Les index restent vides; le script de publication est réduit à un contrôle de verrou. Les agents produisent directement les livrables avec leurs outils.
