# My contributions

**Role:** Solo full-stack developer
**Team size:** 1
**Period:** September – December 2026
**Commits:** 10, all authored by me (`git log --author=SuraNega`)

I built the whole system end to end. Below is the work grouped by area, with the commits behind it.

## Backend API

- Designed a **modular Express architecture** (routes → Zod validation → controller → service) across 5 feature modules: auth, customers, credits, payments, activity/dashboard
- Built **JWT authentication** with bcrypt password hashing and profile / password management
- Implemented the **business rules**: derived balances, automatic credit status (unpaid / partial / paid), payment-to-credit ownership checks, and no credit for blacklisted customers
- Added a shared **activity logger** and a **central error handler**
- Commits: `ba26b6d` full backend · `55c0e34` activity service · `3482b25` customer services

## Database

- Designed the **PostgreSQL schema**: 5 tables, `CHECK` constraints, foreign keys with `CASCADE` / `SET NULL`, and 13 indexes
- Wrote seed data and a **clean-initialization migration** script
- Changed the schema over time (for example, removing a field the shop no longer needed)
- Commits: `ba26b6d` · `d3500ce` · `f6873b1`

## Frontend

- Built the React 19 + Vite single-page app: **6 pages** and **11 reusable components** (modals, confirm dialog, navbar, mobile nav, stat cards, status badges, error boundary)
- Built the **debt ledger dashboard**, the customer directory with filters, the customer detail page with credit / payment / activity tabs, the activity history with day grouping and date filters, and settings
- Wrote a custom **CSS design system** with dark / light themes and responsive layouts
- Commits: `17f179e` client structure · `55c0e34` dashboard, activity, navigation · `3482b25` customer pages, API client · `9bc2f4a` pages and components

## Localization & local formats

- Built **English / Amharic** localization from scratch (React context + JSON dictionaries, 174 keys each)
- Built an **Ethiopian phone input** that accepts `09…`, `07…`, `+251…`, normalizes numbers to `+251` and detects Ethio Telecom / Safaricom, with matching normalization on the server
- Phone-aware search on both the server and the client
- Filled in missing translation keys so every label renders in both languages
- Commits: `3482b25` · `96740ff` · `f6873b1` · `3187bb5`

## Deployment

- Set up **Vercel deployment**: static client build, a serverless entry point that reuses the Express app, and SPA rewrites
- Made database configuration work for both local PostgreSQL and a hosted connection string with SSL
- Commit: `d3500ce`

## Security hardening

- Added login brute-force protection and API rate limiting, Helmet security headers, a pinned JWT algorithm, per-request user checks, protection against username enumeration by timing, strict input limits and id checks, overpayment protection, and error responses with no internal details
- Updated dependencies to fix known security vulnerabilities
- Commit: `c1ffd52`
