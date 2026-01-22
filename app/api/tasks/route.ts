import { NextResponse } from "next/server";

// Define a Task type (TypeScript)
type Task = {
  id: number;
  title: string;
  completed: boolean;
};

// Temporary in-memory data
let tasks: Task[] = [
  { id: 1, title: "Learn TypeScript", completed: false },
];

// GET → return all tasks
export async function GET() {
  return NextResponse.json(tasks);
}

// POST → create a new task
export async function POST(request: Request) {
  const body = await request.json();

  if (!body.title) {
    return NextResponse.json(
      { error: "Title is required" },
      { status: 400 }
    );
  }

  const newTask: Task = {
    id: tasks.length + 1,
    title: body.title,
    completed: false,
  };

  tasks.push(newTask);

  return NextResponse.json(newTask, { status: 201 });
}
