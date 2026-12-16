import type { NextFunction, Request, Response } from "express";
import { ZodError } from "zod";

export const asyncHandler = (handler: (req: Request, res: Response, next: NextFunction) => Promise<unknown>) =>
  (req: Request, res: Response, next: NextFunction) => Promise.resolve(handler(req, res, next)).catch(next);

export const errorHandler = (error: unknown, _req: Request, res: Response, _next: NextFunction) => {
  if (error instanceof ZodError) return res.status(400).json({ message: "Data tidak valid", errors: error.flatten() });
  console.error(error);
  return res.status(500).json({ message: "Terjadi kesalahan pada server" });
};
