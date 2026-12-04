# IDÉE-LAB — ATLAS-IDEA (`LIVE_ADAPTIVE_WEB_RUN`)

> Catalogue d'innovation du Fenua. Système agentique de germination, validation et présentation d'idées (mère → enfant → petit-enfant) propulsé par recherche web directe live et dimensionnement automatique des preuves.

---

## Démarrage rapide

### Prérequis

- [XAMPP](https://www.apachefriends.org/) ou stack équivalente (Apache + PHP 8+ + MySQL/MariaDB)
- [Node.js](https://nodejs.org/) 18+
- MySQL 5.7+ ou MariaDB 10.3+

### Installation

```bash
# 1. Cloner ou copier le projet dans htdocs
cd /chemin/vers/xampp/htdocs/IDEE-LAB

# 2. Installer les dépendances Node
npm install

# 3. Configurer l'environnement
cp .env.example .env

# 4. Créer les tables et contraintes MySQL
mysql -u root -p atlas_idea < sql/schema.sql
mysql -u root -p atlas_idea < sql/constraints-mysql.sql

# 5. Ouvrir le dashboard : http://localhost/IDEE-LAB/index-dashboard.html
```

---

## Architecture

```
IDEE-LAB/
├── index-dashboard.html   # Dashboard principal (Vanilla JS + D3.js v7 + GSAP FLIP)
├── js/                    # Adaptateur API (maquette-api.js) et composants
├── styles/                # Feuilles de style Material 3 Expressive
├── api/                   # API REST PHP (agent-push, project, dashboard, stats...)
├── sql/                   # Schéma (16 tables) et contraintes MySQL
├── data/                  # Profils de scoring et règles adaptatives (scoring-profiles.json)
├── scripts/               # Pipeline MySQL (agent-push-client, redacteur-profiles, validate-populate)
├── .agents/scripts/       # Moteur de seuils adaptatifs, spawn fractal et validateurs
├── agent-menu/capsules/   # Instructions canoniques des 7 rôles d'agents IA
└── work-depot/            # Packets actifs (mother-ideas, child-ideas, grandchild-ideas)
```

### Flux de données (`LIVE_ADAPTIVE_WEB_RUN`)

1. L'agent calcule automatiquement le budget de preuves requis pour le projet via `npm run score:adaptive -- work-depot/<type>/<slug>`.
2. L'agent effectue ses recherches web en direct (`google_web_search` + vérification HTTP 200) et produit les livrables JSON dans `work-depot/{type}/{slug}/`.
3. Pour créer une sous-idée enfant (`depth=2`) ou petit-enfant (`depth=3`) avec héritage automatique des preuves, l'agent exécute `npm run depot:spawn`.
4. `scripts/agent-push-client.js --redact --validate` pousse les données vers `api/agent-push.php`, génère les 4 profils (PUBLIC, EXPERT, INVESTOR, TECHNIQUE), peuple les 10 tables normalisées et vérifie la qualité linguistique.

---

## Commandes essentielles

```bash
# Valider l'ensemble du projet (5 étapes) + self-test du contrat de preuves
npm test && npm run validate:web-research

# Calculer le budget adaptatif de recherches et d'URLs d'une idée
npm run score:adaptive -- work-depot/mother-ideas/<slug>

# Créer un packet enfant ou petit-enfant avec héritage automatique des preuves
npm run depot:spawn -- --parent <parent-slug> --slug <child-slug> --title "<Titre>" --claim "<Seed claim>"

# Pousser une idée en MySQL, générer les 4 profils et valider l'intégrité
node scripts/agent-push-client.js --slug <slug> --dir work-depot/mother-ideas/<slug>/ --type mother-agent --validate --redact
```

---

## Agents et rôles

Les instructions canoniques des agents sont dans **`agent-menu/capsules/`** :

- [`idea-scout.md`](./agent-menu/capsules/idea-scout.md)
- [`mother-agent.md`](./agent-menu/capsules/mother-agent.md)
- [`child-agent.md`](./agent-menu/capsules/child-agent.md)
- [`grandchild-agent.md`](./agent-menu/capsules/grandchild-agent.md)
- [`validator.md`](./agent-menu/capsules/validator.md)
- [`integrator.md`](./agent-menu/capsules/integrator.md)
- [`rework.md`](./agent-menu/capsules/rework.md)

---

## Documentation de référence

- [`AGENTS.md`](./AGENTS.md) — Protocole agentique complet (`LIVE_ADAPTIVE_WEB_RUN`)
- [`FRAC-PLAYBOOK.md`](./FRAC-PLAYBOOK.md) — Playbook opérationnel
- [`GEMINI.md`](./GEMINI.md) — Règles de recherche web directe live
