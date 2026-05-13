import type { Metadata } from 'next';
import React from 'react';

export const metadata: Metadata = {
  title: 'Task Tracker',
  description: 'A minimal static task tracker dashboard built with Next.js and Prisma.'
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        style={{
          margin: 0,
          fontFamily: 'Inter, -apple-system, BlinkMacSystemFont, Segoe UI, Roboto, Helvetica, Arial, sans-serif',
          backgroundColor: '#f7f8fa',
          color: '#111827'
        }}
      >
        {children}
      </body>
    </html>
  );
}
