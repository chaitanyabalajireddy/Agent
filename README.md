# Productivity Planner

A minimal, deployment-ready Next.js app using TypeScript and Prisma schema setup.

## What this app does

This app is a simple Productivity Planner with a clean UI and two pages:

- **Home**: Shows app title, description, and summary cards:
  - Total Focus Items
  - Completed Today
  - Pending Items
- **Tasks**: Shows a task board with sample tasks and statuses.

## Client-side interactive buttons

On the **Tasks** page, there are two functional browser-side buttons using React state only:

1. **Add Sample Task**: Adds a new sample task card.
2. **Mark First Pending Complete**: Finds the first pending task and marks it completed.

No backend calls or API routes are used for these interactions.

## Prisma note

The project includes a valid Prisma schema configured for **SQLite** with a `Task` model.
The app UI does **not** connect to Prisma at runtime and does not require runtime database configuration.

## Local setup

```bash
npm install
npm run dev
```

## Docker

Build image:

```bash
docker build -t productivity-planner .
```

Run container:

```bash
docker run -p 3000:3000 productivity-planner
```
