# Credit Tracker: Shop Credit & Debt Management

> Know who owes what, at a glance.

Credit Tracker is a full-stack web app for a small neighbourhood shop that sells on credit. The shop owner records what each customer takes on credit, receives full or partial payments, and sees at a glance who still owes money and how much. Every change is written to an audit trail. The interface works in **English and Amharic** and uses Ethiopian phone number formats (Ethio Telecom and Safaricom).

> **Source code:** this repository. Frontend in [`client/`](client), API in [`server/`](server), Vercel entry point in [`api/`](api). All names and phone numbers in the screenshots are made-up demo data.

---

## Screenshots

### Debt ledger (dashboard)
Outstanding debt, number of customers with debt and cash collected, plus a searchable list of every customer who still owes money, with one-click **Pay** and **+ Credit** actions.
![Debt ledger dashboard](assets/screenshots/debt-ledger-dashboard.png)

### Customers directory
Search by name or phone, and filter by All / Active / Has Debt / Blacklisted.
![Customers directory](assets/screenshots/customers-directory.png)

### Customer detail
Balance summary, credit history with paid / remaining per item and status, payment history and a per-customer activity log.
![Customer detail](assets/screenshots/customer-detail.png)

### Activity history
An audit trail of every credit, payment and account change, grouped by day, with search and date filters.
![Activity history](assets/screenshots/activity-history.png)

### Amharic interface, light theme
![Dashboard in Amharic, light theme](assets/screenshots/dashboard-amharic-light.png)

### Login
![Login](assets/screenshots/login.png)

---

## Architecture

![System architecture](assets/architecture/system-architecture.png)

**React 19 (Vite)** single-page app → **Express 4** REST JSON API → **PostgreSQL**, deployable to **Vercel** as static files plus one serverless function.
More detail: [docs/architecture.md](docs/architecture.md)

---

## Key features

- **Credit ledger:** record items taken on credit with amount, credit date, optional due date and notes
- **Payments:** pay off a specific credit, or record a general payment to the account; overpaying a credit is blocked
- **Automatic status:** each credit moves between *unpaid → partial → paid* as payments come in
- **Customer management:** add, edit, delete, and **blacklist** with a reason (blacklisted customers cannot take new credit)
- **Audit trail:** every action is logged with who did it and when, both globally and per customer
- **Bilingual UI:** English ⇄ Amharic switch (174 translation keys per language), plus dark / light theme
- **Ethiopian phone numbers:** accepts `09…`, `07…`, `+251…`, normalizes to `+251` and detects the carrier
- **Secure API:** JWT login, bcrypt passwords, rate-limited login, Helmet headers, Zod validation on every input
- **Responsive:** desktop navbar and a dedicated mobile navigation

Full list: [docs/features.md](docs/features.md)

---

## Tech stack

| Layer | Technologies |
|---|---|
| Frontend | React 19, Vite 8, plain CSS (custom design system), lucide-react icons, canvas-confetti |
| Backend | Node.js, Express 4, jsonwebtoken (JWT), bcryptjs, Zod, Helmet, express-rate-limit, CORS |
| Database | PostgreSQL (via `pg` connection pool) |
| Tooling / Deploy | Oxlint, Vercel (static build + serverless API function) |

Details: [docs/technologies.md](docs/technologies.md)

---

## By the numbers

| | |
|---|---|
| Frontend pages | 6 (Login, Debt Ledger, Customers, Customer Detail, Activity Log, Settings) |
| Reusable UI components | 11 |
| Backend modules | 5 (auth, customers, credits, payments, activity/dashboard) |
| REST endpoints | 21 (including health check) |
| Database tables | 5, with 13 indexes |
| Languages | 2 (English, Amharic) |

---

## My role

**Solo full-stack developer.** I designed and built the whole system: database schema, REST API, React frontend, localization, and deployment setup.
See [docs/my-contributions.md](docs/my-contributions.md).

---

## Run it locally

Requirements: Node.js and PostgreSQL.

```bash
# 1. Install dependencies
npm --prefix server install
npm --prefix client install

# 2. Configure the API
cp server/.env.example server/.env
#    Set DB_NAME / DB_USER / DB_PASSWORD for an empty PostgreSQL database you created,
#    and JWT_SECRET to a random string of at least 32 characters.

# 3. Create the tables and the first admin account
cd server && node src/db/migrate_clean.js && cd ..

# 4. Start the API (port 5000) and the frontend (port 5173)
npm run dev:server
npm run dev
```

The setup script prints the first admin login. Change that password in **Settings** right away.

---

## Documentation

- [Features](docs/features.md)
- [Technologies](docs/technologies.md)
- [Architecture](docs/architecture.md)
- [My contributions](docs/my-contributions.md)

---

© 2026 Sura Nega. All rights reserved. The code is public to read, not licensed for reuse. See [LICENSE](LICENSE).
