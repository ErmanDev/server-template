import { NextFunction, Request, Response } from "express";
import { AppError } from "../utils/http";

export const errorMiddleware = (
  error: Error,
  _req: Request,
  res: Response,
  _next: NextFunction
): void => {
  const statusCode = error instanceof AppError ? error.statusCode : 500;
  const message = error.message || "Internal server error.";

  res.status(statusCode).json({
    success: false,
    message,
  });
};
