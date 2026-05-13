# Task Tracker (Next.js + TypeScript + Prisma)

This is a minimal, deployment-ready Task Tracker web app built with Next.js App Router and TypeScript.

It provides a clean static dashboard UI that includes:
- App title: **Task Tracker**
- A short description
- Three sample task cards
- Task status labels (Pending, In Progress, Completed)
- A summary section with total, completed, and pending task counts

The project includes a Prisma schema configured for SQLite and is migration-ready.

## Tech Stack
- Next.js (App Router)
- TypeScript
- Prisma
- SQLite (schema configuration)

## Local Setup

1. Install dependencies:

```bash
npm install
```

2. Run development server:

```bash
npm run dev
```

3. Build for production:

```bash
npm run build
```

4. Start production server:

```bash
npm run start
```

The production server runs on `0.0.0.0:3000`.

## Docker

Build image:

```bash
docker build -t next-task-tracker-prisma .
```

Run container:

```bash
docker run --rm -p 3000:3000 next-task-tracker-prisma
```

## Prisma Note

This app includes a SQLite Prisma schema (`prisma/schema.prisma`) and does not require runtime database configuration for the static UI.

If you later want to run Prisma migrations locally, the schema is ready for that workflow.
