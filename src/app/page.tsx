export default function Page() {
  const tasks = [
    { id: 1, title: "Create a Next.js page", completed: true },
    { id: 2, title: "Add a sample Prisma schema", completed: true },
    { id: 3, title: "Keep the demo minimal", completed: false }
  ];

  return (
    <main style={{ padding: "2rem", fontFamily: "sans-serif" }}>
      <h1>Minimal Next.js + TypeScript + Prisma Demo</h1>
      <p>
        This page is static. The Prisma schema is included only as a sample and is not used at runtime.
      </p>

      <h2>Sample Tasks</h2>
      <ul>
        {tasks.map((task) => (
          <li key={task.id}>
            {task.title} {task.completed ? "✅" : "⬜"}
          </li>
        ))}
      </ul>
    </main>
  );
}
