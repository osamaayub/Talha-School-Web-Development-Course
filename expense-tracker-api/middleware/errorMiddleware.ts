import type { ErrorRequestHandler, Request, Response } from "express";
import mongoose from "mongoose";

// Throw this when the client sent something wrong
export class BadRequestError extends Error {
  status = 400;
}

// Any URL that no route matched
export function notFound(req: Request, res: Response): void {
  res.status(404).json({ error: "Route not found" });
}

// Turns errors into JSON responses.
// Express knows this is an error handler because it takes four parameters.
export const errorHandler: ErrorRequestHandler = (err, req, res, next) => {
  // The expense broke one or more schema rules
  if (err instanceof mongoose.Error.ValidationError) {
    const messages = Object.values(err.errors).map((e) =>
      e instanceof mongoose.Error.CastError
        ? `${e.path} must be a valid ${e.kind.toLowerCase()}`
        : e.message,
    );
    res.status(400).json({ error: messages.join(". ") });
    return;
  }
  // The id in the URL is not a valid MongoDB id
  if (err instanceof mongoose.Error.CastError) {
    res.status(400).json({ error: "Invalid id" });
    return;
  }
  // Everything else, including BadRequestError and invalid JSON
  const status: number = err.status ?? 500;
  if (status >= 500) console.error(err);
  res.status(status).json({ error: status < 500 ? err.message : "Server error" });
};
