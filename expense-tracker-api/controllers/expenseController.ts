import type { Request, Response } from "express";
import type { QueryFilter } from "mongoose";
import { BadRequestError } from "../middleware/errorMiddleware.ts";
import {
  categories,
  type Category,
  type Expense,
  ExpenseModel,
} from "../models/expenseModel.ts";

type IdRequest = Request<{ id: string }>;

const DAY_IN_MS = 24 * 60 * 60 * 1000;

// Keeps only the fields a client may set, so nobody can change _id or createdAt.
// The schema checks the values when the expense is saved.
function pickExpenseFields(body: Partial<Expense> = {}): Partial<Expense> {
  const fields: Partial<Expense> = {};
  if (body.title !== undefined) fields.title = body.title;
  if (body.amount !== undefined) fields.amount = body.amount;
  if (body.category !== undefined) fields.category = body.category;
  if (body.date !== undefined) fields.date = body.date;
  if (body.note !== undefined) fields.note = body.note;
  return fields;
}

// Reads a day such as 2026-12-28 from the URL. Days start at midnight UTC.
function parseDay(name: string, value: unknown): Date {
  const day = new Date(`${value}T00:00:00Z`);
  // Comparing it back also rejects days that do not exist, such as 2026-02-31
  if (Number.isNaN(day.getTime()) || day.toISOString().slice(0, 10) !== value) {
    throw new BadRequestError(`${name} must be a date like 2026-12-28`);
  }
  return day;
}

// Turns ?category=food&from=2026-12-01&to=2026-12-31 into a MongoDB filter
function buildFilter(query: Request["query"]): QueryFilter<Expense> {
  const { category, from, to } = query;
  const filter: QueryFilter<Expense> = {};

  if (category !== undefined) {
    if (!categories.includes(category as Category)) {
      throw new BadRequestError(
        `category must be one of: ${categories.join(", ")}`,
      );
    }
    filter.category = category as Category;
  }
  if (from !== undefined || to !== undefined) {
    filter.date = {
      ...(from !== undefined && { $gte: parseDay("from", from) }),
      // Before the start of the next day, so all of the "to" day is included
      ...(to !== undefined && {
        $lt: new Date(parseDay("to", to).getTime() + DAY_IN_MS),
      }),
    };
  }
  return filter;
}

function sendNotFound(res: Response): void {
  res.status(404).json({ error: "Expense not found" });
}

// CREATE
export async function createExpense(req: Request, res: Response): Promise<void> {
  const expense = new ExpenseModel(pickExpenseFields(req.body));
  await expense.save();
  res.status(201).json(expense);
}

// READ all that match the filters, newest first
export async function getExpenses(req: Request, res: Response): Promise<void> {
  const expenses = await ExpenseModel.find(buildFilter(req.query)).sort({
    date: -1,
  });
  res.json(expenses);
}

// SUMMARY: MongoDB adds up the amounts for each category
export async function getSummary(req: Request, res: Response): Promise<void> {
  const byCategory = await ExpenseModel.aggregate<{
    category: Category;
    total: number;
    count: number;
  }>([
    { $match: buildFilter(req.query) },
    { $group: { _id: "$category", total: { $sum: "$amount" }, count: { $sum: 1 } } },
    // Rounding fixes tiny decimal errors, such as 0.1 + 0.2 = 0.30000000000000004
    { $project: { _id: 0, category: "$_id", total: { $round: ["$total", 2] }, count: 1 } },
    { $sort: { total: -1 } },
  ]);

  const total = byCategory.reduce((sum, item) => sum + item.total, 0);
  const count = byCategory.reduce((sum, item) => sum + item.count, 0);
  res.json({ total: Number(total.toFixed(2)), count, byCategory });
}

// READ one
export async function getExpense(req: IdRequest, res: Response): Promise<void> {
  const expense = await ExpenseModel.findById(req.params.id);
  if (!expense) return sendNotFound(res);
  res.json(expense);
}

// UPDATE: only the fields that were sent change
export async function updateExpense(
  req: IdRequest,
  res: Response,
): Promise<void> {
  const changes = pickExpenseFields(req.body);
  if (Object.keys(changes).length === 0) {
    throw new BadRequestError(
      "Send title, amount, category, date or note to update",
    );
  }
  const expense = await ExpenseModel.findById(req.params.id);
  if (!expense) return sendNotFound(res);
  expense.set(changes);
  await expense.save();
  res.json(expense);
}

// DELETE
export async function deleteExpense(
  req: IdRequest,
  res: Response,
): Promise<void> {
  const expense = await ExpenseModel.findByIdAndDelete(req.params.id);
  if (!expense) return sendNotFound(res);
  res.status(204).end();
}
