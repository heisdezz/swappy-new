# Hats — PocketBase + TanStack Start

Full-stack scaffold combining:
- **Backend (`backend/`)**: Custom Go app built on [`ganigeorgiev.com/pocketbase/pocketbase`](https://ganigeorgiev.com/pocketbase/pocketbase) `v0.42.3`
- **Frontend (`web/`)**: TanStack Start + React 19 + TanStack Router + TanStack Query + Tailwind CSS v4 + PocketBase JS SDK (`pocketbase`) managed with `bun`

## Getting Started

Run both the PocketBase Go server (`http://127.0.0.1:8090`) and the TanStack Start dev server (`http://localhost:3000`):

```bash
bun run dev
```

Or run each service separately:

```bash
# Terminal 1 — PocketBase backend
bun run dev:backend

# Terminal 2 — TanStack Start frontend
bun run dev:web
```

### First-time PocketBase Superuser Setup

On first start, PocketBase prints an installer URL in the terminal, or you can create a superuser directly:

```bash
cd backend
go run . superuser upsert admin@example.com your-password-here
```

## Project Structure

- `backend/main.go` — PocketBase Go entrypoint with automigrations enabled during `go run` and a sample `/api/hello` route
- `web/src/lib/pocketbase.ts` — Browser/SSR-safe PocketBase client helpers
- `web/src/lib/queries.ts` — TanStack Query `queryOptions` for PocketBase health & custom API routes
- `web/src/routes/index.tsx` — Starter page displaying live PocketBase connection status
