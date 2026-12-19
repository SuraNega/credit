# Features

Every feature below is implemented in this repository's source code.

## Authentication & account

- Username / password login that returns a **JWT** (24-hour expiry by default)
- Passwords stored as **bcrypt** hashes
- Session kept in the browser; any `401` response logs the user out automatically
- **Settings page:** change display name and preferred language, and change password (current password required)

## Debt ledger (dashboard)

- Three summary cards: **Total Outstanding Debt**, **Customers with Debt**, **Total Cash Collected**
- **Active debtors list**, sorted by highest balance
- Instant search across name, phone (any format: `09…`, `+251…`, `251…`) and block
- Quick actions on every row: **Pay** and **+ Credit**, plus global **Record Credit** / **Receive Payment** buttons

## Customers

- Customer directory as cards showing phone, block, status and outstanding debt
- Server-side search by name or phone number (phone search ignores the `0` / `251` / `+251` prefix)
- Filters: **All**, **Active**, **Has Debt**, **Blacklisted**
- Add / edit customer: name, phone, block, preferred language, notes
- **Blacklist** a customer with a reason, or reactivate them; blacklisted customers cannot be given new credit
- Delete a customer (their credits and payments are removed with them)

## Customer detail

- Header with status badge, tap-to-call phone link, carrier badge (Ethio Telecom / Safaricom), block and notes
- Balance summary: **current debt**, **total credit taken**, **total paid**
- Three tabs:
  - **Credit history:** item, amount, paid, remaining, status, date taken, with edit and delete
  - **Payment history:** each payment and the credit it paid off, if any
  - **Activity log:** everything that happened to this customer

## Credits

- Record an item on credit with amount, credit date, optional due date and notes
- Edit or delete a credit
- Status is computed from linked payments: **unpaid → partial → paid**
- Changing a credit's amount recalculates its status

## Payments

- Pay off a **specific credit** or record a **general payment** to the customer's account
- A payment that is bigger than what is left on a credit is rejected
- Deleting a payment recalculates the linked credit's status
- A short confetti animation when a payment is saved

## Activity history (audit trail)

- Every create / update / delete of customers, credits and payments, plus blacklist changes, is logged with the user and a readable description
- Entries grouped by day (**Today**, **Yesterday**, then full dates)
- Search by customer, phone, action, details or user
- Filter by a specific calendar date

## Localization & UX

- **English ⇄ Amharic** switch, with 174 translation keys in each language
- **Dark / light** theme; both theme and language choice are remembered
- Ethiopian phone input that accepts local or international formats and stores numbers as `+251XXXXXXXXX`
- Responsive layout with a separate mobile navigation bar
- Error boundary so a crash in one view does not blank the whole app

## API security

- Login rate limit (10 failed attempts per 15 minutes per IP) and a general API rate limit
- Helmet security headers; CORS restricted to the configured client origin
- **Zod** schemas validate every request body and query, with length and amount limits
- Numeric id checks on every `/:id` route
- JWT signature algorithm pinned, and the user is re-checked on every request
- All SQL uses parameterized queries
- Error responses never include stack traces or internal details
