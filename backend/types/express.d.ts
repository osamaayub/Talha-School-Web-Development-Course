import type { Task } from "./task.ts";

// Tells TypeScript about req.task, which loadTask sets on routes with :id
declare global {
  namespace Express {
    interface Request {
      task: Task;
    }
  }
}
