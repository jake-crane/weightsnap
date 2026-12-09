# WeightSnap

A small web app for logging your body weight, setting a goal weight, and watching your progress on a chart.

## Features

- **Sign in with GitHub or Google.** Accounts are matched by verified email, so you can use either provider for the same account.
- **Log weigh-ins** with a date and an optional note, in pounds or kilograms.
- **Progress chart** of your entries over time, with your goal shown as a reference line.
- **Goal weight** that you can set, change, or remove.
- **Display unit toggle** between lbs and kg. Your choice is saved to your account, and entries logged in the other unit are converted for display.
- **Installable on your phone.** On iPhone, open the site in Safari, tap Share, then **Add to Home Screen**. It opens full screen, without the browser's address bar.
- **Opens instantly, even offline.** Once you've opened the dashboard signed in, it opens straight away from the copy saved on your last visit, so it's usable while a cold server wakes up or with no connection at all. Fresh data replaces it as soon as the server responds. Weights you log offline are saved on the device and upload when you're back online and the app is open (iPhone doesn't allow background sync). Changing units, editing your goal and deleting saved entries need a connection.

## Tech stack

- [Next.js 16](https://nextjs.org) (App Router, Server Actions) with React 19 and TypeScript
- [Auth.js / NextAuth v5](https://authjs.dev) with database sessions
- [Drizzle ORM](https://orm.drizzle.team) on Postgres, through `node-postgres`
- [Recharts](https://recharts.org) for the chart and [Tailwind CSS v4](https://tailwindcss.com) for styling
- [Zod](https://zod.dev) for validating form input

## Getting started

### Prerequisites

- Node.js 20 or later
- A Postgres database. `docker compose` runs one locally (see [Running with Docker](#running-with-docker)), or use any other Postgres.
- OAuth apps for GitHub and/or Google

### 1. Install dependencies

```bash
npm install
```

### 2. Configure environment variables

Copy the example file and fill in the values:

```bash
cp .env.example .env.local
```

| Variable | Description |
| --- | --- |
| `DATABASE_URL` | Postgres connection string |
| `AUTH_SECRET` | Secret for signing sessions. Generate one with `npx auth secret`. |
| `AUTH_GITHUB_ID` / `AUTH_GITHUB_SECRET` | GitHub OAuth app credentials |
| `AUTH_GOOGLE_ID` / `AUTH_GOOGLE_SECRET` | Google OAuth client credentials |

Set the OAuth callback URLs to:

- GitHub: `http://localhost:3000/api/auth/callback/github`
- Google: `http://localhost:3000/api/auth/callback/google`

### 3. Run database migrations

```bash
npm run db:migrate
```

Next.js reads `.env.local`, but `drizzle-kit` only reads `.env`. If `DATABASE_URL` is only in `.env.local`, load it when you run the command:

```bash
node --env-file=.env.local node_modules/.bin/drizzle-kit migrate
```

### 4. Start the dev server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) and sign in.

## Running with Docker

Compose runs three services:

- **`db`:** Postgres 16. Data lives in the `pgdata` volume, so it survives restarts.
- **`migrate`:** applies pending migrations, then exits.
- **`app`:** the production build, so the service worker and offline mode work. It starts once the migrations finish.

Put `AUTH_SECRET` and the OAuth credentials in `.env` or `.env.local` as in step 2. Compose reads both. In the containers, `DATABASE_URL` always points at the `db` service, whatever the env files say. Then:

```bash
docker compose up -d --build      # start on http://localhost:3000
```

To run `npm run dev`, `drizzle-kit` or Drizzle Studio from the host against the same database, use `DATABASE_URL="postgresql://weightsnap:weightsnap@localhost:5433/weightsnap"`. The database is published on port 5433, so it doesn't clash with another Postgres on 5432. Set `WEIGHTSNAP_DB_PORT` to change it. `docker compose down -v` deletes the database volume.

To serve on another port, set `WEIGHTSNAP_PORT`, for example `WEIGHTSNAP_PORT=3005 docker compose up -d`. Sign-in sends OAuth providers back to `http://localhost:<port>`. If you change the port, add the matching callback URLs to your OAuth apps. Otherwise sign-in fails. To serve on another address, such as a domain behind a reverse proxy, set `WEIGHTSNAP_URL` to it, for example `WEIGHTSNAP_URL=https://weightsnap.example.com`. Compose reads `WEIGHTSNAP_PORT` and `WEIGHTSNAP_URL` from the shell or from `.env`.

## Scripts

| Command | What it does |
| --- | --- |
| `npm run dev` | Start the development server |
| `npm run build` | Build for production |
| `npm run start` | Serve the production build |
| `npm run lint` | Run ESLint |
| `npm run db:generate` | Generate a new migration from changes to `src/db/schema.ts` |
| `npm run db:migrate` | Apply pending migrations |
| `npm run db:studio` | Open Drizzle Studio to browse the database |

## Project structure

```
src/
  app/
    (public)/page.tsx             Landing page, with the form and graph to try
    (public)/login/page.tsx       Sign-in page
    dashboard/page.tsx            Main dashboard (chart, entries, form, goal)
    dashboard/actions.ts          Server Actions for entries, goals, and units
    api/auth/[...nextauth]/       Auth.js route handler
    api/entries/                  Creates entries; used by the offline sync queue
    api/health/                   Lets the app check it can reach the server
  auth.ts                         Auth.js config (providers, Drizzle adapter)
  proxy.ts                        Protects /dashboard routes
  components/                     UI components (chart, form, entry list, etc.)
  db/schema.ts                    Drizzle schema
  db/index.ts                     Database client
  lib/units.ts                    lbs/kg conversion helpers
  lib/pending-entries.ts          On-device queue of entries not yet synced
public/sw.js                      Service worker that keeps the app usable offline
drizzle/                          Generated SQL migrations
```

## Offline mode

The full requirements, how it works, and how to test it are in [docs/offline.md](docs/offline.md).

The service worker only registers in production builds, so use `npm run build` and `npm run start`. `next start` needs `AUTH_TRUST_HOST=true` to accept sign-ins on `localhost`. Vercel sets this up automatically. In development, the app removes any service worker left over from a production run on the same port.

## Deployment

The app deploys to [Vercel](https://vercel.com). Set the same environment variables in your Vercel project, and add the production callback URLs (`https://<your-domain>/api/auth/callback/github` and `.../google`) to your OAuth apps. Run `npm run db:migrate` against the production database before deploying a schema change.
