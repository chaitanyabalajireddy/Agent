# Minimal Next.js + TypeScript + Prisma Demo

This is a very small demo project using:
- Next.js (App Router)
- TypeScript
- Prisma schema (sample only)

The page is static and does **not** connect to a database.

## Run the app

1. Install dependencies:

npm install

2. Start development server:

npm run dev

Then open http://localhost:3000

## Optional Prisma commands

If you want to try Prisma locally, run:

npx prisma generate
npx prisma migrate dev --name init

Before running migration commands, create a local `.env` file with:

DATABASE_URL="file:./dev.db"
