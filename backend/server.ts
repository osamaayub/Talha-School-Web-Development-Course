import express from "express";
import { errorHandler, notFound } from "./middleware/errorMiddleware.ts";
import taskRoutes from "./routes/taskRoutes.ts";

const app = express();
const PORT = process.env.PORT || 3000;

// Read JSON request bodies into req.body
app.use(express.json());

app.use("/api/tasks", taskRoutes);

// These go last, so they only run when no route has answered
app.use(notFound);
app.use(errorHandler);

app.listen(PORT, (err) => {
  if (err) throw err;
  console.log(`API running at http://localhost:${PORT}/api/tasks`);
});
