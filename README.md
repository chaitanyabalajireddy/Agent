# Productivity Planner

A minimal deployment-ready Next.js app using TypeScript and Prisma schema definitions.

This app is a clean, static Productivity Planner UI with two pages:
- **Home** (`/`) with summary cards and navigation to Tasks
- **Tasks** (`/tasks`) with task cards and client-side interactivity

## Client-side interactive buttons
On the Tasks page, there are two functional browser-only buttons:
1. **Add Sample Task** — adds a new sample task to the list using React state
2. **Mark First Pending Complete** — finds the first Pending task and marks it Completed using React state

No backend API routes are used, and no runtime database calls are made.

## Prisma
The project includes a valid SQLite Prisma schema (`prisma/schema.prisma`) with a `Task` model.

The app UI does not connect to Prisma at runtime, and no runtime database configuration is required.

## Local setup

```bash
npm install
npm run dev
```

## Docker

```bash
docker build -t productivity-planner .
docker run -p 3000:3000 productivity-planner
```
