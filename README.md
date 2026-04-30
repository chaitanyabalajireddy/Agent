# Minimal Next.js + TypeScript + Prisma Demo

This is a minimal demo app using Next.js App Router with TypeScript and a sample Prisma schema.

## Run locally

1. Install dependencies:
   npm install

2. Start development server:
   npm run dev

## Run with Docker

3. Build Docker image:
   docker build -t minimal-next-prisma-demo .

4. Run container:
   docker run -p 3000:3000 minimal-next-prisma-demo

## Optional Prisma commands

If you want to run Prisma migration/generation locally, create a local `.env` file with:

DATABASE_URL="file:./dev.db"

Then you can run:

- npx prisma generate
- npx prisma migrate dev --name init
