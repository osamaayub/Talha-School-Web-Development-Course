import type { Request, Response } from "express";
import * as tasks from "../data/tasks.ts";
import type { CreateTaskInput, UpdateTaskInput } from "../types/task.ts";

// CREATE
export function createTask(req: Request, res: Response): void {
  // validateCreate has already checked that the body has this shape
  const { title, done = false }: CreateTaskInput = req.body;
  const task = tasks.create({ title: title.trim(), done });
  res.status(201).json(task);
}

// READ all
export function getTasks(req: Request, res: Response): void {
  res.json(tasks.getAll());
}

// READ one
export function getTask(req: Request, res: Response): void {
  res.json(req.task);
}

// UPDATE: only the fields that were sent change
export function updateTask(req: Request, res: Response): void {
  const { title, done }: UpdateTaskInput = req.body;
  const changes: UpdateTaskInput = {};
  if (title !== undefined) changes.title = title.trim();
  if (done !== undefined) changes.done = done;
  res.json(tasks.update(req.task, changes));
}

// DELETE
export function deleteTask(req: Request, res: Response): void {
  tasks.remove(req.task);
  res.status(204).end();
}
