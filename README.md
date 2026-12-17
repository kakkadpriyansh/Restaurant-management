# Khodiyar Restaurant

Restaurant management software by [PRNexGen.in](https://prnexgen.in/): billing, tables, kitchen display, menu, stock, delivery, staff and accounts in one self-hosted app. It runs on the restaurant's own network, so billing and the kitchen display keep working without internet.

<p align="center">
  <img src="apps/web/public/logo.png" alt="Khodiyar Restaurant logo" width="160">
</p>

## Features

- **Billing:** dine-in, takeaway and delivery, split and merged bills, part payments, GST
- **Tables and reservations:** floor plan, bookings, waitlist, QR table ordering
- **Kitchen display:** live tickets by station, timers and sound alerts
- **Menu:** add-ons, combos, half portions, and a ready vegetarian Gujarati, Punjabi and Chinese menu
- **Stock and purchasing:** recipes, food cost, suppliers, purchase orders, wastage
- **Staff:** roles and permissions, attendance, shifts, payroll
- **Accounts and reports:** expenses, cash closing, profit and loss, Excel, PDF and CSV export

## Built with

NestJS, Prisma and PostgreSQL for the backend. Next.js, React and Tailwind CSS for the web app. pnpm workspaces and Turborepo.

## Run it with Docker

```bash
cp .env.example .env     # set POSTGRES_PASSWORD and JWT_SECRET
docker compose up -d --build
docker exec nodedr-restaurant-backend cat /data/state/setup-token
```

Open http://localhost:1995/signup and enter the setup token to create the restaurant.

## Run it for development

You need Node 22 or newer, pnpm and a PostgreSQL database.

```bash
pnpm install
cp apps/backend/.env.example apps/backend/.env     # set DATABASE_URL and JWT_SECRET
pnpm --filter @nodedr-restaurant/types build
cd apps/backend && pnpm exec prisma migrate deploy && cd ../..
pnpm --filter @nodedr-restaurant/backend dev       # terminal 1, port 4001
pnpm --filter web exec next dev -p 1995            # terminal 2, port 1995
```

## Load the vegetarian menu

Create the restaurant at `/signup` first, then run:

```bash
cd apps/backend
npx ts-node prisma/seed-veg-menu.ts
```

It adds 66 dishes and is safe to run again. Prices are samples, so check them before billing.

## Change the branding

Product name, company name and support link are in [`apps/web/lib/brand.ts`](apps/web/lib/brand.ts). Optional pages are switched on or off in [`apps/web/lib/features.ts`](apps/web/lib/features.ts).

## Support

https://prnexgen.in/contact

## Licence

[AGPL-3.0](LICENSE). Based on Nodedr OrderRestro; see [NOTICE](NOTICE).
