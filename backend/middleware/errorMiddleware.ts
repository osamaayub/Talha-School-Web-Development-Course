import type { ErrorRequestHandler, Request, Response } from "express";

// Any URL that no route matched
export function notFound(req: Request, res: Response): void {
  res.status(404).json({ error: "Route not found" });
}

// Errors, including invalid JSON in a request body.
// Express knows this is an error handler because it takes four parameters.
export const errorHandler: ErrorRequestHandler = (err, req, res, next) => {
  const status: number = err.status ?? 500;
  if (status >= 500) console.error(err);
  res.status(status).json({ error: status < 500 ? err.message : "Server error" });
};
