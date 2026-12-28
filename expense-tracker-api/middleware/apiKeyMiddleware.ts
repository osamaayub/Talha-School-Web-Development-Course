import type { NextFunction, Request, Response } from "express";

// Only lets a request through if it sends the right x-api-key header
export function requireApiKey(
  req: Request,
  res: Response,
  next: NextFunction,
): void {
  const key = process.env.API_KEY;
  // If no key is set on the server, refuse everyone instead of letting them in
  if (!key || req.get("x-api-key") !== key) {
    res.status(401).json({ error: "Missing or wrong x-api-key header" });
    return;
  }
  next();
}
