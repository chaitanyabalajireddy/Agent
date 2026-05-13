# Minimal Next.js + Prisma App

A minimal deployment-ready Next.js app using TypeScript, App Router, and Prisma with SQLite.

## Prerequisites

- Node.js 20+
- npm

## Install

```bash
npm install
```

## Prisma

Generate Prisma client:

```bash
npx prisma generate
```

## Development

```bash
npm run dev
```

## Build

```bash
npm run build
```

## Start

```bash
npm run start
```

Runs on `0.0.0.0:3000`.

## Docker

Build image:

```bash
docker build -t minimal-nextjs-prisma-app .
```

Run container:

```bash
docker run -p 3000:3000 minimal-nextjs-prisma-app
```
