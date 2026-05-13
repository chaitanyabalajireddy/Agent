import type { Metadata } from 'next';
import React from 'react';

export const metadata: Metadata = {
  title: 'Minimal Next.js Prisma App',
  description: 'A minimal static Next.js page with Prisma setup'
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
