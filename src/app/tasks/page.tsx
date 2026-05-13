"use client";

import Link from "next/link";
import { useState } from "react";

type TaskStatus = "Pending" | "In Progress" | "Completed";

type Task = {
  id: number;
  title: string;
  description: string;
  status: TaskStatus;
};

const initialTasks: Task[] = [
  {
    id: 1,
    title: "Plan morning priorities",
    description: "List top 3 priorities for focused deep work.",
    status: "Pending"
  },
  {
    id: 2,
    title: "Write weekly report",
    description: "Summarize completed deliverables and upcoming goals.",
    status: "In Progress"
  },
  {
    id: 3,
    title: "Inbox zero",
    description: "Clear actionable emails and archive non-essential threads.",
    status: "Completed"
  }
];

function statusColor(status: TaskStatus): string {
  if (status === "Completed") return "#16a34a";
  if (status === "In Progress") return "#d97706";
  return "#6b7280";
}

export default function TasksPage() {
  const [tasks, setTasks] = useState<Task[]>(initialTasks);

  const addSampleTask = () => {
    const newId = tasks.length ? Math.max(...tasks.map((t) => t.id)) + 1 : 1;
    const sampleTask: Task = {
      id: newId,
      title: `Sample Task ${newId}`,
      description: "A newly added sample focus item for your planner.",
      status: "Pending"
    };
    setTasks((prev) => [...prev, sampleTask]);
  };

  const markFirstPendingComplete = () => {
    setTasks((prev) => {
      const idx = prev.findIndex((t) => t.status === "Pending");
      if (idx === -1) return prev;
      const updated = [...prev];
      updated[idx] = { ...updated[idx], status: "Completed" };
      return updated;
    });
  };

  return (
    <main>
      <section style={{ marginBottom: 16 }}>
        <h1 style={{ marginTop: 0, marginBottom: 6, fontSize: 30 }}>Task Board</h1>
        <p style={{ margin: 0, color: "#4b5563" }}>Track and update your task statuses with simple controls.</p>
      </section>

      <section style={{ display: "flex", gap: 10, flexWrap: "wrap", marginBottom: 18 }}>
        <button
          onClick={addSampleTask}
          style={{
            border: "none",
            backgroundColor: "#2563eb",
            color: "#fff",
            padding: "10px 14px",
            borderRadius: 8,
            cursor: "pointer",
            fontWeight: 600
          }}
        >
          Add Sample Task
        </button>

        <button
          onClick={markFirstPendingComplete}
          style={{
            border: "1px solid #d1d5db",
            backgroundColor: "#fff",
            color: "#111827",
            padding: "10px 14px",
            borderRadius: 8,
            cursor: "pointer",
            fontWeight: 600
          }}
        >
          Mark First Pending Complete
        </button>
      </section>

      <section style={{ display: "grid", gap: 12, marginBottom: 20 }}>
        {tasks.map((task) => (
          <article
            key={task.id}
            style={{
              background: "#ffffff",
              border: "1px solid #e5e7eb",
              borderRadius: 12,
              padding: 14
            }}
          >
            <h2 style={{ marginTop: 0, marginBottom: 8, fontSize: 20 }}>{task.title}</h2>
            <p style={{ marginTop: 0, marginBottom: 10, color: "#4b5563", lineHeight: 1.5 }}>{task.description}</p>
            <span
              style={{
                display: "inline-block",
                padding: "4px 10px",
                borderRadius: 999,
                backgroundColor: "#f3f4f6",
                border: "1px solid #e5e7eb",
                color: statusColor(task.status),
                fontWeight: 700,
                fontSize: 12
              }}
            >
              {task.status}
            </span>
          </article>
        ))}
      </section>

      <Link
        href="/"
        style={{
          textDecoration: "none",
          color: "#2563eb",
          fontWeight: 600
        }}
      >
        ← Back to Home
      </Link>
    </main>
  );
}
