"use client";

import { useEffect, useState } from "react";

// TypeScript type for a task
type Task = {
  id: number;
  title: string;
  completed: boolean;
};

export default function Home() {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [newTask, setNewTask] = useState("");

  // Fetch tasks when page loads
  useEffect(() => {
    fetch("/api/tasks")
      .then((res) => res.json())
      .then((data) => setTasks(data));
  }, []);

  // Add a new task
  const addTask = async () => {
    if (!newTask.trim()) return;

    const res = await fetch("/api/tasks", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ title: newTask }),
    });

    const createdTask = await res.json();
    setTasks([...tasks, createdTask]);
    setNewTask("");
  };

  return (
    <main className="min-h-screen bg-gray-100 p-8">
      <h1 className="text-3xl font-bold mb-6">My Tasks</h1>

      <div className="flex gap-2 mb-6">
        <input
          className="flex-1 border rounded p-2"
          placeholder="New task"
          value={newTask}
          onChange={(e) => setNewTask(e.target.value)}
        />
        <button
          onClick={addTask}
          className="bg-blue-600 text-white px-4 rounded"
        >
          Add
        </button>
      </div>

      <ul className="space-y-3">
        {tasks.map((task) => (
          <li
            key={task.id}
            className="bg-white p-4 rounded shadow"
          >
            {task.title}
          </li>
        ))}
      </ul>
    </main>
  );
}
