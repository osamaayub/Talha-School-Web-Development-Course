import express from "express";
import { connectDB } from "./config/db.ts";
import { requireApiKey } from "./middleware/apiKeyMiddleware.ts";
import { errorHandler, notFound } from "./middleware/errorMiddleware.ts";
import expenseRoutes from "./routes/expenseRoutes.ts";

const app = express();
const PORT = process.env.PORT || 3002;

// Open to everyone, to check that the API is up
app.get("/", (req, res) => {
  res.json({ name: "Expense Tracker API", status: "ok" });
});

// Check the key first, so strangers cannot make the server do any work
app.use("/api/expenses", requireApiKey, express.json(), expenseRoutes);

// These go last, so they only run when no route has answered
app.use(notFound);
app.use(errorHandler);

// Connect to the database first, so no request arrives before it is ready
try {
  await connectDB();
} catch (err) {
  console.error("Could not connect to MongoDB:", (err as Error).message);
  process.exit(1);
}

app.listen(PORT, (err) => {
  if (err) throw err;
  console.log(`API running at http://localhost:${PORT}`);
});
