import Link from 'next/link';

export default function HomePage() {
  const totalFocusItems = 7;
  const completedToday = 3;
  const pendingItems = totalFocusItems - completedToday;

  const cardStyle: React.CSSProperties = {
    backgroundColor: '#ffffff',
    border: '1px solid #e5e7eb',
    borderRadius: 10,
    padding: 16,
    boxShadow: '0 1px 2px rgba(0,0,0,0.04)'
  };

  return (
    <main>
      <h1 style={{ marginBottom: 8, fontSize: 34 }}>Productivity Planner</h1>
      <p style={{ marginTop: 0, marginBottom: 24, color: '#4b5563', lineHeight: 1.5 }}>
        Organize your day with a simple planner view. Track your focus items and monitor progress at a glance.
      </p>

      <section
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))',
          gap: 12,
          marginBottom: 28
        }}
      >
        <div style={cardStyle}>
          <div style={{ fontSize: 13, color: '#6b7280', marginBottom: 8 }}>Total Focus Items</div>
          <div style={{ fontSize: 24, fontWeight: 700 }}>{totalFocusItems}</div>
        </div>

        <div style={cardStyle}>
          <div style={{ fontSize: 13, color: '#6b7280', marginBottom: 8 }}>Completed Today</div>
          <div style={{ fontSize: 24, fontWeight: 700 }}>{completedToday}</div>
        </div>

        <div style={cardStyle}>
          <div style={{ fontSize: 13, color: '#6b7280', marginBottom: 8 }}>Pending Items</div>
          <div style={{ fontSize: 24, fontWeight: 700 }}>{pendingItems}</div>
        </div>
      </section>

      <Link
        href="/tasks"
        style={{
          display: 'inline-block',
          textDecoration: 'none',
          backgroundColor: '#111827',
          color: '#ffffff',
          padding: '10px 14px',
          borderRadius: 8,
          fontWeight: 600
        }}
      >
        Go to Task Board
      </Link>
    </main>
  );
}
