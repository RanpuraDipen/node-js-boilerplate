# 🧱 Node.js Boilerplate

## 🧾 Folder Structure

```
src/
├── app/            # main app
    ├── controllers/    # Request handlers
    ├── routes/         # Express routes
    ├── services/       # Business logic
    ├── models/         # DB models (queries)
├── config/         # Configuration files (env, db, etc.)
├── constants/      # Constants files
├── database/       # Drizzle ORM schemas, migrations, seeders
├── jobs/           # Cron jobs or background tasks
├── locales/        # i18n translations (en, fr, etc.)
├── middlewares/    # Express middlewares
├── templates/      # PDF and other mail templates (ejs files)
├── tests/          # Jest unit and integration tests
├── types/          # Global interfaces and types
├── utils/          # Utility functions
├── validators/     # Zod schemas for request validation
├── index.ts        # Entry point (env + init)
├── server.ts       # Express app + middleware stack
.env.example        # Environment variables
.prettierrc.json    # Prettier config
eslint.config.mjs   # Eslint config
package.json        # Dependencies and scripts
tsconfig.json       # TypeScript config
```

## ⚙️ Setup

### 1. Prerequisites

- Node.js - v22.16.0 (LTS)
- npm
- mysql

### 2. Clone the repo & install dependencies

```
git clone <repolink>
cd nodejs-boilerplate
npm install
```

### 3. Create `.env` from example

```
cp .env.example .env
```

Edit with your MySQL credentials and app configurations.
