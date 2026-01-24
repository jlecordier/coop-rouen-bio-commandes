# coop-rouen-bio-commandes

Gestion des commandes de La Coop RouenBio

## Architecture

Ce projet est un monorepo contenant :

- **Frontend** : Application Nuxt 3 avec TypeScript et Tailwind CSS
- **Backend** : API NestJS avec SQLite
- **Tests** : Vitest (tests unitaires) et Playwright (tests E2E)
- **Qualité du code** : ESLint et Prettier

## Structure du projet

```
coop-rouen-bio-commandes/
├── apps/
│   ├── backend/          # API NestJS
│   │   ├── src/
│   │   │   ├── database/ # Service SQLite
│   │   │   ├── main.ts
│   │   │   ├── app.module.ts
│   │   │   ├── app.controller.ts
│   │   │   └── app.service.ts
│   │   ├── test/
│   │   └── package.json
│   └── frontend/         # Application Nuxt 3
│       ├── pages/
│       ├── components/
│       ├── public/
│       └── package.json
├── packages/             # Packages partagés (futurs)
├── tests/
│   └── e2e/             # Tests Playwright
├── .eslintrc.js         # Configuration ESLint
├── .prettierrc          # Configuration Prettier
├── playwright.config.ts # Configuration Playwright
└── package.json         # Configuration du workspace
```

## Prérequis

### Installation locale

- Node.js >= 18.0.0
- npm >= 9.0.0

### Installation avec Docker

- Docker >= 20.10.0
- Docker Compose >= 2.0.0

## Installation

### Installation locale

```bash
# Installer toutes les dépendances
npm install
```

### Installation avec Docker

```bash
# Aucune installation nécessaire, Docker s'occupe de tout
```

## Configuration

### Backend

Créer un fichier `.env` dans `apps/backend/` :

```bash
cp apps/backend/.env.example apps/backend/.env
```

Variables d'environnement disponibles :

- `PORT` : Port du serveur (défaut: 3001)
- `NODE_ENV` : Environnement (development/production)
- `DATABASE_PATH` : Chemin vers la base SQLite
- `FRONTEND_URL` : URL du frontend pour CORS

### Frontend

Créer un fichier `.env` dans `apps/frontend/` :

```bash
cp apps/frontend/.env.example apps/frontend/.env
```

Variables d'environnement disponibles :

- `NUXT_PUBLIC_API_BASE` : URL de l'API backend (défaut: http://localhost:3001)

## Développement

### Avec Node.js (Installation locale)

#### Lancer tout le projet

```bash
# Démarrer backend et frontend simultanément
npm run dev
```

#### Lancer individuellement

```bash
# Backend seulement (port 3001)
npm run dev:backend

# Frontend seulement (port 3000)
npm run dev:frontend
```

### Avec Docker

#### Mode développement (avec hot-reload)

```bash
# Démarrer tous les services en mode développement
docker compose -f docker compose.dev.yml up

# Ou en arrière-plan
docker compose -f docker compose.dev.yml up -d

# Arrêter les services
docker compose -f docker compose.dev.yml down
```

#### Mode production

```bash
# Construire et démarrer tous les services en mode production
docker compose up --build

# Ou en arrière-plan
docker compose up -d

# Arrêter les services
docker compose down

# Arrêter et supprimer les volumes (données)
docker compose down -v
```

#### Commandes utiles Docker

```bash
# Voir les logs
docker compose logs -f

# Voir les logs d'un service spécifique
docker compose logs -f backend
docker compose logs -f frontend

# Reconstruire les images
docker compose build

# Reconstruire sans cache
docker compose build --no-cache
```

L'application sera accessible sur :

- Frontend : http://localhost:3000
- Backend : http://localhost:3001
- Backend health check : http://localhost:3001/health

## Build

```bash
# Build de tout le projet
npm run build

# Build individuel
npm run build:backend
npm run build:frontend
```

## Tests

### Tests unitaires (Vitest)

```bash
# Lancer tous les tests unitaires
npm run test:unit

# Tests par workspace
npm run test -w apps/backend
npm run test -w apps/frontend
```

### Tests E2E (Playwright)

```bash
# Installer les navigateurs Playwright
npx playwright install

# Lancer les tests E2E
npm run test:e2e
```

## Qualité du code

### Linting

```bash
# Vérifier le code
npm run lint

# Corriger automatiquement
npm run lint:fix
```

### Formatage

```bash
# Vérifier le formatage
npm run format:check

# Formater le code
npm run format
```

## Base de données

Le projet utilise SQLite via `better-sqlite3`. La base de données est créée automatiquement au démarrage du backend dans le dossier `apps/backend/data/`.

### Schema initial

- **users** : Utilisateurs du système
- **orders** : Commandes

## Technologies utilisées

### Frontend

- **Nuxt 3** : Framework Vue.js pour applications web
- **TypeScript** : Typage statique
- **Tailwind CSS** : Framework CSS utilitaire
- **Vitest** : Framework de tests unitaires

### Backend

- **NestJS** : Framework Node.js progressif
- **TypeScript** : Typage statique
- **better-sqlite3** : Base de données SQLite
- **dotenv** : Gestion des variables d'environnement
- **Vitest** : Framework de tests unitaires

### Outils de développement

- **ESLint** : Linter pour JavaScript/TypeScript
- **Prettier** : Formateur de code
- **Playwright** : Tests E2E
- **npm workspaces** : Gestion du monorepo

## Workflow de développement

1. Créer une branche pour votre fonctionnalité
2. Développer et tester localement
3. Vérifier le code avec `npm run lint`
4. Formater le code avec `npm run format`
5. Lancer les tests avec `npm run test:unit`
6. Créer une pull request

## License

ISC
