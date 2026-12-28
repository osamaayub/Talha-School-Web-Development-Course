import { Router } from "express";
import {
  createExpense,
  deleteExpense,
  getExpense,
  getExpenses,
  getSummary,
  updateExpense,
} from "../controllers/expenseController.ts";

const router = Router();

// These paths are added to /api/expenses, which is set in server.ts
router.post("/", createExpense);
router.get("/", getExpenses);
// This must come before /:id, or Express would treat "summary" as an id
router.get("/summary", getSummary);
router.get("/:id", getExpense);
router.patch("/:id", updateExpense);
router.delete("/:id", deleteExpense);

export default router;
