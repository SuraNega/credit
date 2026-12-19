# Technologies

Versions are the ones installed in the project.

## Frontend

| Technology | Version | Used for |
|---|---|---|
| React | 19.3 | UI, built from function components and hooks |
| React Context | (React built-in) | Auth, language and theme state |
| Vite | 8.4 | Dev server (with `/api` proxy) and production build |
| @vitejs/plugin-react | 6 | React support in Vite |
| lucide-react | 1.47 | Icons |
| canvas-confetti | 1.9 | Payment success animation |
| Plain CSS | n/a | Custom design system: CSS variables for dark / light themes and responsive layout |
| Oxlint | 1.x | Linting |

Localization is built in-house: two JSON dictionaries (English and Amharic) with a small `t('section.key')` lookup in a React context. No i18n library is used.

## Backend

| Technology | Version | Used for |
|---|---|---|
| Node.js | n/a | Runtime (ES modules) |
| Express | 4.22 | REST API |
| pg (node-postgres) | 8.23 | PostgreSQL connection pool and parameterized queries |
| jsonwebtoken | 9.0 | Signing and verifying JWT access tokens (HS256) |
| bcryptjs | 2.4 | Password hashing |
| Zod | 3.25 | Validating request bodies and queries |
| Helmet | 9.0 | HTTP security headers |
| express-rate-limit | 8.7 | Login brute-force protection and general rate limiting |
| cors | 2.8 | Cross-origin policy |
| dotenv | 16 | Environment configuration |
| nodemon | 3 | Auto-restart during development |

## Database

| Technology | Used for |
|---|---|
| PostgreSQL | Main data store: 5 tables, `CHECK` constraints, foreign keys with `ON DELETE CASCADE / SET NULL`, 13 indexes |

## Deployment

| Technology | Used for |
|---|---|
| Vercel | Serves `client/dist` as static files; rewrites `/api/(.*)` to one serverless function that exports the Express app; falls back to `index.html` for client-side routing |
| Managed PostgreSQL | Connects through a `DATABASE_URL` / `POSTGRES_URL` connection string (SSL turned on for remote hosts) |
