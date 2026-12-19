# Architecture

![System architecture](../assets/architecture/system-architecture.png)

Credit Tracker is a classic three-tier web app: a **React single-page app**, a **stateless Express REST API**, and a **PostgreSQL** database.

## 1. Frontend: React SPA

- **Navigation** is driven by state rather than URL routes. `App` holds the active page and the selected customer, and switches between 6 pages: Login, Debt Ledger, Customers, Customer Detail, Activity Log and Settings.
- **Global state** lives in three React contexts:
  - `AuthContext`: token and user, re-checks the profile on load, logs out on an `auth:expired` event
  - `LanguageContext`: English / Amharic dictionaries and the `t()` helper
  - `ThemeContext`: dark / light theme
- **API client:** a small `fetch` wrapper adds the `Authorization: Bearer <token>` header, parses JSON, turns errors into exceptions, and fires `auth:expired` on any `401`.
- **Forms** (credit, payment, customer) open in modals that share a base `Modal` and `ConfirmDialog`.
- In development, Vite proxies `/api` to the API on port 5000. In production the built files are served statically.

## 2. Backend: Express REST API

The API is split into **feature modules**, each with the same layers:

```
routes  →  validation (Zod)  →  controller  →  service (SQL)
```

| Module | Endpoints |
|---|---|
| auth | `POST /api/auth/login`, `GET /api/auth/me`, `PUT /api/auth/profile` |
| customers | list (search, status filter, pagination), get, create, update, `PATCH …/status` (blacklist), delete |
| credits | list / create under `/api/customers/:id/credits`, update / delete under `/api/credits/:id` |
| payments | list / create under `/api/customers/:id/payments`, delete under `/api/payments/:id` |
| activity & dashboard | `GET /api/activity`, `GET /api/activity/customer/:id`, `GET /api/dashboard/summary`, `GET /api/dashboard/top-debtors` |

That is 20 feature endpoints plus `GET /api/health`.

### Request pipeline

1. **Helmet** security headers, **CORS** restricted to the client origin
2. JSON body parser with a size limit
3. **Rate limiting:** a strict limiter on login and a general limiter on `/api`
4. **JWT authentication** on every route except login and health
5. **Id check** (`router.param('id')`) and **Zod validation** of body / query
6. Controller → service → parameterized SQL through a shared `pg` pool
7. A **central error handler** maps known errors to clean JSON and hides internals

### Business rules in the service layer

- **Balances are derived, not stored.** Customer balance = sum of credits − sum of payments, computed with SQL aggregates on every read, so it can never drift out of sync.
- **Credit status** (`unpaid` / `partial` / `paid`) is recalculated whenever a linked payment is added or deleted, or the credit's amount changes.
- A payment linked to a credit must belong to the **same customer** and must not be more than the **remaining amount**.
- **Blacklisted** customers cannot receive new credit.
- Every write calls a shared **activity logger**. Logging failures are caught so they never break the main action.

## 3. Database: PostgreSQL

| Table | Purpose | Key relations |
|---|---|---|
| `users` | Shop admin accounts (bcrypt hash, language, last login) | n/a |
| `customers` | People who buy on credit; `status` is `active` / `blacklisted` | n/a |
| `credit_transactions` | Items given on credit; `amount > 0`; `status` check | → customers (`CASCADE`), → users |
| `payments` | Money received; `amount_paid > 0` | → customers (`CASCADE`), → credit_transactions (`SET NULL`), → users |
| `activity_log` | Audit trail | → users, → customers (`SET NULL`), → credit_transactions (`SET NULL`) |

There are 13 indexes covering lookups by customer, status, date and username. Deleting a customer cleans up their credits and payments, while the audit history is kept.

## 4. Where to find it in the code

| Part | Path |
|---|---|
| React app entry, page switching | [`client/src/App.jsx`](../client/src/App.jsx) |
| Pages | [`client/src/pages/`](../client/src/pages) |
| Components (modals, nav, phone input…) | [`client/src/components/`](../client/src/components) |
| Auth / language / theme contexts | [`client/src/context/`](../client/src/context) |
| API client | [`client/src/api/client.js`](../client/src/api/client.js) |
| Translations | [`client/src/i18n/`](../client/src/i18n) |
| Express app and middleware order | [`server/src/app.js`](../server/src/app.js) |
| Feature modules | [`server/src/modules/`](../server/src/modules) |
| Auth, validation, error middleware | [`server/src/middleware/`](../server/src/middleware) |
| Database schema | [`server/src/db/init_clean.sql`](../server/src/db/init_clean.sql) |
| Vercel serverless entry | [`api/index.js`](../api/index.js) |

## 5. Deployment

```
Vercel
├── client/dist/            static React build
├── /api/(.*)  ──────────▶  api/index.js  (exports the same Express app)
└── /(.*)      ──────────▶  index.html     (SPA fallback)
                                  │
                                  ▼
                       PostgreSQL (DATABASE_URL, SSL)
```

The same Express `app` runs locally through `server.js` (with a startup database check) and on Vercel through a serverless entry point, so there is a single code path for both.
