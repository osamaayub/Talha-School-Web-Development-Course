import type { Task, UpdateTaskInput } from "../types/task.ts";

// This array stands in for a database. It resets when the server restarts.
const tasks: Task[] = [
  { id: 1, title: "Learn Express", done: false },
  { id: 2, title: "Build a CRUD API", done: false },
];
let nextId = 3;

export function getAll(): Task[] {
  return tasks;
}

export function getById(id: number): Task | undefined {
  return tasks.find((task) => task.id === id);
}

// Omit<Task, "id"> is a task without its id, because the id is made here
export function create({ title, done }: Omit<Task, "id">): Task {
  const task: Task = { id: nextId++, title, done };
  tasks.push(task);
  return task;
}

export function update(task: Task, changes: UpdateTaskInput): Task {
  return Object.assign(task, changes);
}

export function remove(task: Task): void {
  tasks.splice(tasks.indexOf(task), 1);
}
