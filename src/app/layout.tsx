import type { Metadata } from "next";
import React from "react";

export const metadata: Metadata = {
  title: "Productivity Planner",
  description: "A minimal productivity planner app with Home and Tasks pages."
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body
        style={{
          margin: 0,
          fontFamily: "Arial, Helvetica, sans-serif",
          backgroundColor: "#f5f7fb",
          color: "#1f2937"
        }}
      >
        <div style={{ maxWidth: 920, margin: "0 auto", padding: "24px" }}>{children}</div>
      </body>
    </html>
  );
}
