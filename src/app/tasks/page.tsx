"use client";

import Link from 'next/link';
import { useState } from 'react';

type TaskStatus = 'Pending' | 'In Progress' | 'Completed';

type Task = {
  id: number;
  title: string;
  description: string;
  status: TaskStatus;
};

const initialTasks: Task[] = [
  {
    id: 1,
    title: 'Plan top priorities',
    description: 'List the three most important outcomes for today.',
    status: 'Pending'
  },
  {
    id: 2,
    title: 'Deep work session',
    description: 'Focus for 60 minutes on the active project milestone.',
    status: 'In Progress'
  },
  {
    id: 3,
    title: 'Review daily progress',
    description: 'Check completed work and set tomorrow\'s first task.',
    status: 'Completed'
  }
];

export default function TasksPage() {
  const [tasks, setTasks] = useState<Task[]>(initialTasks);

  const addSampleTask = () => {
    const newTask: Task = {
      id: Date.now(),
      title: `Sample Task ${tasks.length + 1}`,
      description: 'A newly added sample task from client-side state.',
      status: 'Pending'
    };
    setTasks((prev) => [...prev, newTask]);
  };

  const markFirstPendingComplete = () => {
    setTasks((prev) => {
      const index = prev.findIndex((task) => task.status === 'Pending');
      if (index === -1) return prev;
      const updated = [...prev];
      updated[index] = { ...updated[index], status: 'Completed' };
      return updated;
    });
  };

  const statusColor = (status: TaskStatus): string => {
    if (status === 'Completed') return '#166534';
    if (status === 'In Progress') return '#92400e';
    return '#374151';
  };

  const statusBackground = (status: TaskStatus): string => {
    if (status === 'Completed') return '#dcfce7';
    if (status === 'In Progress') return '#fef3c7';
    return '#e5e7eb';
  };

  return (
    <main>
      <h1 style={{ marginBottom: 8, fontSize: 30 }}>Task Board</h1>
      <p style={{ marginTop: 0, marginBottom: 20, color: '#4b5563' }}>
        Track your tasks with a simple visual board and quick local actions.
      </p>

      <div style={{ display: 'flex', gap: 10, marginBottom: 20, flexWrap: 'wrap' }}>
        <button
          onClick={addSampleTask}
          style={{
            border: 'none',
            backgroundColor: '#111827',
            color: '#fff',
            padding: '10px 12px',
            borderRadius: 8,
            cursor: 'pointer',
            fontWeight: 600
          }}
        >
          Add Sample Task
        </button>

        <button
          onClick={markFirstPendingComplete}
          style={{
            border: '1px solid #d1d5db',
            backgroundColor: '#fff',
            color: '#111827',
            padding: '10px 12px',
            borderRadius: 8,
            cursor: 'pointer',
            fontWeight: 600
          }}
        >
          Mark First Pending Complete
        </button>
      </div>

      <section style={{ display: 'grid', gap: 12, marginBottom: 24 }}>
        {tasks.map((task) => (
          <article
            key={task.id}
            style={{
              backgroundColor: '#fff',
              border: '1px solid #e5e7eb',
              borderRadius: 10,
              padding: 14,
              boxShadow: '0 1px 2px rgba(0,0,0,0.04)'
            }}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', gap: 10, alignItems: 'center' }}>
              <h2 style={{ margin: 0, fontSize: 18 }}>{task.title}</h2>
              <span
                style={{
                  fontSize: 12,
                  fontWeight: 700,
                  padding: '4px 8px',
                  borderRadius: 999,
                  color: statusColor(task.status),
                  backgroundColor: statusBackground(task.status)
                }}
              >
                {task.status}
              </span>
            </div>
            <p style={{ marginTop: 8, marginBottom: 0, color: '#4b5563', lineHeight: 1.45 }}>{task.description}</p>
          </article>
        ))}
      </section>

      <Link
        href="/"
        style={{
          textDecoration: 'none',
          color: '#111827',
          border: '1px solid #d1d5db',
          padding: '8px 12px',
          borderRadius: 8,
          display: 'inline-block'
        }}
      >
        Back to Home
      </Link>
    </main>
  );
}
