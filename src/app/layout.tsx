import type { Metadata } from 'next';
import React from 'react';

export const metadata: Metadata = {
  title: 'Productivity Planner',
  description: 'A minimal productivity planner built with Next.js and TypeScript.'
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body
        style={{
          margin: 0,
          fontFamily: 'Arial, Helvetica, sans-serif',
          backgroundColor: '#f7f8fa',
          color: '#1f2937'
        }}
      >
        <div
          style={{
            maxWidth: 960,
            margin: '0 auto',
            padding: '24px 16px 40px'
          }}
        >
          {children}
        </div>
      </body>
    </html>
  );
}
