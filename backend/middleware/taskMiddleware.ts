import type { NextFunction, Request, Response } from "express";
import * as tasks from "../data/tasks.ts";

// TypeScript cannot know what a client will send, so the fields start as
// unknown and are checked while the server runs.
interface UncheckedBody {
  title?: unknown;
  done?: unknown;
}

// Runs before every route with :id, and puts the matching task on req.task
export function loadTask(
  req: Request,
  res: Response,
  next: NextFunction,
  id: string,
): void {
  const task = tasks.getById(Number(id));
  if (!task) {
    res.status(404).json({ error: "Task not found" });
    return;
  }
  req.task = task;
  next();
}

// Returns an error message, or null when the fields are valid.
// Fields that were not sent are skipped, so each check below adds what it requires.
function findFieldError({ title, done }: UncheckedBody): string | null {
  if (title !== undefined && (typeof title !== "string" || !title.trim())) {
    return "title must be a non-empty string";
  }
  if (done !== undefined && typeof done !== "boolean") {
    return "done must be true or false";
  }
  return null;
}

export function validateCreate(
  req: Request,
  res: Response,
  next: NextFunction,
): void {
  const body: UncheckedBody = req.body ?? {};
  const error =
    body.title === undefined ? "title is required" : findFieldError(body);
  if (error) {
    res.status(400).json({ error });
    return;
  }
  next();
}

export function validateUpdate(
  req: Request,
  res: Response,
  next: NextFunction,
): void {
  const body: UncheckedBody = req.body ?? {};
  const error =
    body.title === undefined && body.done === undefined
      ? "Send title or done to update"
      : findFieldError(body);
  if (error) {
    res.status(400).json({ error });
    return;
  }
  next();
}
