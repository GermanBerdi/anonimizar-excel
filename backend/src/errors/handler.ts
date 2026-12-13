// Central error handler, registered in server.ts after the routes.
// Never logs the request body: it may carry a bank statement.

import type { NextFunction, Request, Response } from "express";
import { z } from "zod";

import * as Errors from "./errors.js";

import * as models from "../models/models.js";

const errorToString = (error: unknown): string => {
  if (error instanceof Error) return error.message;
  if (typeof error === "object") return JSON.stringify(error);
  return String(error);
};

const getCause = (error: unknown): unknown => {
  if (error && typeof error === "object" && "cause" in error) return error.cause;
  return undefined;
};

const buildErrorChain = (error: unknown): string => {
  if (!error) return "";
  const message = errorToString(error);
  const cause = getCause(error);
  return cause ? `${message}\n  → ${buildErrorChain(cause)}` : message;
};

export const errorHandler = (error: unknown, req: Request, res: Response, _next: NextFunction): void => {
  const timestamp = new Date().toISOString();
  const chain = buildErrorChain(error);
  const stack = error instanceof Error ? error.stack : undefined;

  console.error(
    `[${timestamp}] ${req.method} ${req.path}\n` +
      `  IP:     ${req.ip}\n` +
      `  Error:\n  → ${chain}\n` +
      `  Stack:\n  → ${stack ?? "No stack info"}`,
  );

  if (error instanceof z.ZodError) {
    res.status(models.enums.HttpStatus.BAD_REQUEST).json({ hasError: true, message: error.message });
    return;
  }

  if (error instanceof Errors.BaseError) {
    res.status(error.statusCode).json({ hasError: true, message: error.message });
    return;
  }

  res.status(models.enums.HttpStatus.INTERNAL_SERVER_ERROR).json({ hasError: true, message: "Unexpected error" });
};
