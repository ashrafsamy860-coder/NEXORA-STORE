# NEXORA STORE

A multi-department e-commerce storefront built with Next.js App Router, React, TypeScript, Tailwind CSS and Redux Toolkit. The current backend foundation uses PostgreSQL, Prisma and Zod.

## Requirements

- Node.js 20.9 or newer
- npm
- PostgreSQL 14+
- Internet connection for the sample DummyJSON catalogue

## Quick start

1. Install dependencies:

   ```bash
   npm install
   ```

2. Create a PostgreSQL database named `nexora_store`.

3. Copy `.env.example` to `.env` and set your PostgreSQL credentials in `DATABASE_URL`. On Windows PowerShell: `Copy-Item .env.example .env`.

4. Generate Prisma Client and create the database schema:

   ```bash
   npm run db:generate
   npm run db:migrate
   ```

   When prompted for a migration name, use `init`.

5. Import the sample catalogue:

   ```bash
   npm run db:seed
   ```

6. Start the app:

   ```bash
   npm run dev
   ```

Open http://localhost:3000.

## Database commands

- `npm run db:generate` — generate Prisma Client
- `npm run db:migrate` — create/apply a development migration
- `npm run db:deploy` — apply committed migrations in deployment
- `npm run db:seed` — import/update the sample catalogue
- `npm run db:studio` — open Prisma Studio


## Vercel deployment (important)

The storefront reads products from PostgreSQL. A successful frontend deployment alone does not create the catalogue.

1. In Vercel, open **Project → Settings → Environment Variables**.
2. Add `DATABASE_URL` with the connection string for your hosted PostgreSQL database (for example, a Neon or Supabase PostgreSQL connection string). Make it available to **Production**, **Preview**, and **Development** as needed. Use the provider's pooled/runtime URL if required by that provider.
3. Keep the committed `vercel.json` build command (`npm run vercel-build`). It runs `prisma migrate deploy`, imports/updates the sample catalogue, then builds Next.js.
4. Redeploy the project. The seed uses upserts, so rerunning it updates existing demo products instead of creating duplicate product IDs.

If `DATABASE_URL` is missing or the catalogue source cannot be reached, the deployment now fails with a clear error rather than silently publishing an empty catalogue. Do not put database credentials in source control.

## Main routes

- `/` — homepage and departments
- `/departments/[slug]` — department landing pages
- `/products` — searchable, filterable and sortable catalogue
- `/products/[id]` — product details
- `/cart`, `/wishlist`, `/checkout` — shopping flow
- `/orders` — legacy browser-local demo order history
- `/api/orders` — server-side order creation endpoint

## Backend foundation included

- The storefront catalogue (home page, product listing, product details and department pages) now reads from PostgreSQL through Prisma. DummyJSON is used only by the one-time demo seed script.

- PostgreSQL data model for users, products, orders and order items.
- Prisma Client singleton for Next.js server runtime.
- Zod validation for incoming order payloads.
- Server-side price calculation; the browser cannot submit its own prices or totals.
- Product availability and stock checks on the server.
- Transactional stock decrement and order creation.
- Checkout now submits to `POST /api/orders`; successful orders are stored in PostgreSQL.

## Important current limitations

This is a backend foundation, not yet a complete production commerce system:

- The catalogue seed imports sample data from DummyJSON and adds 30 clearly labelled NEXORA demo items across beauty and sports to bring those departments to 30 products each. The storefront requires the database to be migrated and seeded before it can display products. Replace all sample data with the merchant's approved catalogue before launch.
- Authentication and authorization are not implemented yet. User and role fields are present in the schema for the next phase.
- Payment processing is not implemented. Orders are created with `PENDING` status; no money is collected.
- Customer order history is not yet exposed through an authenticated API. The `/orders` page currently displays only legacy browser-local demo records.
- There is no admin dashboard yet.
- Stock is decremented when an order is created. Add payment expiry/cancellation and stock-restoration workflows before accepting real orders.
- Shipping price ($7.50 below $100; free at/above $100) is a demo business rule and must be configured for the target merchant.
- Replace sample policies, contact details, social links, product imagery and all business-specific copy before selling/deploying.

## Production checklist

Before handling real customers, implement authentication, role-based admin access, verified payment webhooks, order status transitions, cancellation/refund handling, rate limiting, audit logs, monitoring, automated tests, backups, privacy/terms review and deployment secrets. Never commit `.env` or production credentials.
# NEXORA
# NEXORA-project
# NEXORA-project
