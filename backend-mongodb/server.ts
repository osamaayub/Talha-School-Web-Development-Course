import express from "express";
import { connectDB } from "./config/db.ts";
import { errorHandler, notFound } from "./middleware/errorMiddleware.ts";
import bookRoutes from "./routes/bookRoutes.ts";

const app = express();
const PORT = process.env.PORT || 3001;

// Read JSON request bodies into req.body
app.use(express.json());

app.use("/api/books", bookRoutes);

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
  console.log(`API running at http://localhost:${PORT}/api/books`);
});
