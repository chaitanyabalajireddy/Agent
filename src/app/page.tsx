const sampleTasks = [
  { id: 1, title: "Set up Next.js project", completed: true },
  { id: 2, title: "Add sample Prisma schema", completed: true },
  { id: 3, title: "Render static task list", completed: false }
];

export default function HomePage() {
  return (
    <main style={{ maxWidth: 640, margin: "40px auto", padding: "0 16px", fontFamily: "Arial, sans-serif" }}>
      <h1>Minimal Next.js + TypeScript + Prisma Demo</h1>
      <p>
        This page is fully static. Prisma is included only as a sample schema file and is not used at runtime on this page.
      </p>

      <h2>Sample Tasks</h2>
      <ul>
        {sampleTasks.map((task) => (
          <li key={task.id}>
            {task.title} {task.completed ? "✅" : "⬜"}
          </li>
        ))}
      </ul>
    </main>
  );
}
