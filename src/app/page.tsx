import Link from "next/link";

const summaryCards = [
  { label: "Total Focus Items", value: 12 },
  { label: "Completed Today", value: 5 },
  { label: "Pending Items", value: 7 }
];

export default function HomePage() {
  return (
    <main>
      <section
        style={{
          background: "#ffffff",
          border: "1px solid #e5e7eb",
          borderRadius: 12,
          padding: 24,
          marginBottom: 20
        }}
      >
        <h1 style={{ marginTop: 0, marginBottom: 12, fontSize: 32 }}>Productivity Planner</h1>
        <p style={{ margin: 0, lineHeight: 1.6, color: "#4b5563" }}>
          Plan your day with clarity. Track focus tasks, monitor completion progress, and keep your work
          priorities organized.
        </p>
      </section>

      <section
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))",
          gap: 12,
          marginBottom: 20
        }}
      >
        {summaryCards.map((card) => (
          <article
            key={card.label}
            style={{
              background: "#ffffff",
              border: "1px solid #e5e7eb",
              borderRadius: 12,
              padding: 16
            }}
          >
            <div style={{ fontSize: 14, color: "#6b7280", marginBottom: 8 }}>{card.label}</div>
            <div style={{ fontSize: 28, fontWeight: 700 }}>{card.value}</div>
          </article>
        ))}
      </section>

      <Link
        href="/tasks"
        style={{
          display: "inline-block",
          textDecoration: "none",
          backgroundColor: "#2563eb",
          color: "#ffffff",
          padding: "10px 16px",
          borderRadius: 8,
          fontWeight: 600
        }}
      >
        Go to Task Board
      </Link>
    </main>
  );
}
