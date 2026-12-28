import { model, Schema } from "mongoose";

export const categories = [
  "food",
  "transport",
  "bills",
  "shopping",
  "health",
  "fun",
  "other",
] as const;

// One of the words above, so TypeScript catches a misspelled category
export type Category = (typeof categories)[number];

export interface Expense {
  title: string;
  amount: number;
  category: Category;
  date: Date;
  note?: string;
}

const expenseSchema = new Schema<Expense>(
  {
    title: { type: String, required: [true, "title is required"], trim: true },
    amount: {
      type: Number,
      required: [true, "amount is required"],
      min: [0.01, "amount must be more than 0"],
      validate: {
        validator: (value: number) => Number(value.toFixed(2)) === value,
        message: "amount can have at most 2 decimal places",
      },
    },
    category: {
      type: String,
      required: [true, "category is required"],
      enum: {
        values: [...categories],
        message: `category must be one of: ${categories.join(", ")}`,
      },
    },
    // Date.now is passed without (), so it runs again for each new expense
    date: { type: Date, required: [true, "date is required"], default: Date.now },
    note: { type: String, trim: true },
  },
  { timestamps: true, versionKey: false },
);

export const ExpenseModel = model<Expense>("Expense", expenseSchema);
