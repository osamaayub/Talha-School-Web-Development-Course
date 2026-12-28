import { Router } from "express";
import {
  createTask,
  deleteTask,
  getTask,
  getTasks,
  updateTask,
} from "../controllers/taskController.ts";
import {
  loadTask,
  validateCreate,
  validateUpdate,
} from "../middleware/taskMiddleware.ts";

const router = Router();

router.param("id", loadTask);

// These paths are added to /api/tasks, which is set in server.ts
router.post("/", validateCreate, createTask);
router.get("/", getTasks);
router.get("/:id", getTask);
router.patch("/:id", validateUpdate, updateTask);
router.delete("/:id", deleteTask);

export default router;
