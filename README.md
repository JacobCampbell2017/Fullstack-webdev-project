# Fullstack Web Development Project

A social media-style web app designed for food lovers. Users discover restaurants, leave food reviews, and follow what others are eating.

## Overview

- **Users** create profiles, post reviews of restaurants, and see a personalized home feed.
- **Restaurants** can be browsed and searched with filters.
- **Reviews** connect the two, forming the core content of the app.

## Tech Stack

- **MySQL** – relational database
- **Express** – backend REST API
- **React** – frontend client
- **Node.js** – server runtime

## Local Database

Run these commands from the repo root with Docker Compose v2. `cp -n` keeps an existing `backend/.env`.

```bash
cp -n backend/.env.example backend/.env
```

Set `DB_PASSWORD` in `backend/.env` and use `DB_HOST=127.0.0.1`, `DB_USER=root`, and `DB_NAME=food_reviews` for this local setup.


```bash
docker compose --env-file backend/.env up -d db
docker compose --env-file backend/.env logs db
docker compose --env-file backend/.env exec db mysql -u root -p food_reviews -e 'SHOW TABLES;'
```

To check the connection while the backend is running:

```bash
npm --prefix backend
npm --prefix backend run dev
# In another terminal:
curl -fsS http://localhost:5001/api/health
```

The health endpoint returns `{"db":"ok"}` if it is successfully running. To stop MySQL and keep its data, run `docker compose --env-file backend/.env down`.

## Accounts & Admin

New accounts get the `user` role. Create the admin account (credentials come from `ADMIN_*` in `backend/.env`; `admin` / `admin` in `.env.example`, local dev only):

```bash
npm --prefix backend run create-admin
```

## Code Style & Linting

All JavaScript follows the [Airbnb JavaScript Style Guide](https://github.com/airbnb/javascript), enforced by [ESLint 9](https://eslint.org/) using [`eslint-config-airbnb-extended`](https://www.npmjs.com/package/eslint-config-airbnb-extended). Every pull request to `main` is linted automatically by GitHub Actions (`.github/workflows/lint.yml`), and lint errors fail the check.

### Running the linter

Install dependencies once with `npm install`, then:

| Command | What it does |
|---|---|
| `npm run lint` | Check all files (same as CI) |
| `npm run lint:fix` | Check and auto-fix what it can (semicolons, quotes, spacing, etc.) |
| `npx eslint <path>` | Check a specific file or folder, e.g. `npx eslint client/src/App.jsx` |
| `npx eslint <path> --fix` | Auto-fix a specific file or folder |

Run `npm run lint:fix` before pushing. Some problems (like unused variables) can't be auto-fixed and need a manual edit.

> Use `npx eslint`, not `npx check` / `npx fix`: `npx` runs whatever package matches the name, so those would download unrelated packages.

### What the rules cover

Rules are configured in `eslint.config.mjs`:

- **Core JavaScript**: `const`/`let` instead of `var`, template strings instead of `+` concatenation, no unused variables, strict equality (`===`).
- **Formatting**: 2-space indentation, single quotes, required semicolons, trailing commas, 100-character max line length.
- **Imports**: `import`/`export` syntax, no duplicate or unresolved imports.
- **React**: JSX best practices, correct use of hooks (e.g. no hooks inside conditions), accessibility checks (e.g. images need `alt` text).
- **Node.js**: rules for the Express server code.

**Errors** fail the CI check. **Warnings** (e.g. `console.log`) are reported but don't fail it.
