type TaskStatus = 'Pending' | 'In Progress' | 'Completed';

type Task = {
  id: number;
  title: string;
  description: string;
  status: TaskStatus;
};

const tasks: Task[] = [
  {
    id: 1,
    title: 'Design homepage layout',
    description: 'Create a clean dashboard structure for the task tracker.',
    status: 'Pending'
  },
  {
    id: 2,
    title: 'Prepare project documentation',
    description: 'Write setup and deployment instructions for the app.',
    status: 'In Progress'
  },
  {
    id: 3,
    title: 'Finalize release checklist',
    description: 'Review build and container steps before deployment.',
    status: 'Completed'
  }
];

function statusStyle(status: TaskStatus): React.CSSProperties {
  const base: React.CSSProperties = {
    padding: '4px 10px',
    borderRadius: '999px',
    fontSize: '12px',
    fontWeight: 600,
    display: 'inline-block'
  };

  if (status === 'Completed') {
    return { ...base, backgroundColor: '#dcfce7', color: '#166534' };
  }

  if (status === 'In Progress') {
    return { ...base, backgroundColor: '#dbeafe', color: '#1e40af' };
  }

  return { ...base, backgroundColor: '#fef3c7', color: '#92400e' };
}

export default function HomePage() {
  const totalTasks = tasks.length;
  const completedTasks = tasks.filter((task) => task.status === 'Completed').length;
  const pendingTasks = tasks.filter((task) => task.status === 'Pending').length;

  return (
    <main
      style={{
        maxWidth: '900px',
        margin: '0 auto',
        padding: '40px 20px 60px'
      }}
    >
      <header style={{ marginBottom: '28px' }}>
        <h1 style={{ margin: 0, fontSize: '32px', fontWeight: 700 }}>Task Tracker</h1>
        <p style={{ marginTop: '10px', color: '#4b5563', fontSize: '16px' }}>
          A simple and minimal dashboard to monitor your current tasks and progress.
        </p>
      </header>

      <section
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))',
          gap: '12px',
          marginBottom: '24px'
        }}
      >
        <div
          style={{
            backgroundColor: '#ffffff',
            border: '1px solid #e5e7eb',
            borderRadius: '10px',
            padding: '14px 16px'
          }}
        >
          <div style={{ fontSize: '13px', color: '#6b7280' }}>Total Tasks</div>
          <div style={{ marginTop: '8px', fontSize: '24px', fontWeight: 700 }}>{totalTasks}</div>
        </div>

        <div
          style={{
            backgroundColor: '#ffffff',
            border: '1px solid #e5e7eb',
            borderRadius: '10px',
            padding: '14px 16px'
          }}
        >
          <div style={{ fontSize: '13px', color: '#6b7280' }}>Completed Tasks</div>
          <div style={{ marginTop: '8px', fontSize: '24px', fontWeight: 700 }}>{completedTasks}</div>
        </div>

        <div
          style={{
            backgroundColor: '#ffffff',
            border: '1px solid #e5e7eb',
            borderRadius: '10px',
            padding: '14px 16px'
          }}
        >
          <div style={{ fontSize: '13px', color: '#6b7280' }}>Pending Tasks</div>
          <div style={{ marginTop: '8px', fontSize: '24px', fontWeight: 700 }}>{pendingTasks}</div>
        </div>
      </section>

      <section>
        <h2 style={{ margin: '0 0 12px', fontSize: '20px' }}>Tasks</h2>
        <div style={{ display: 'grid', gap: '12px' }}>
          {tasks.map((task) => (
            <article
              key={task.id}
              style={{
                backgroundColor: '#ffffff',
                border: '1px solid #e5e7eb',
                borderRadius: '10px',
                padding: '16px'
              }}
            >
              <div
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'flex-start',
                  gap: '12px'
                }}
              >
                <div>
                  <h3 style={{ margin: '0 0 6px', fontSize: '17px' }}>{task.title}</h3>
                  <p style={{ margin: 0, color: '#4b5563', fontSize: '14px', lineHeight: 1.5 }}>
                    {task.description}
                  </p>
                </div>
                <span style={statusStyle(task.status)}>{task.status}</span>
              </div>
            </article>
          ))}
        </div>
      </section>
    </main>
  );
}
