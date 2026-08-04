import type { NextFunction, Request, Response } from "express";
import { Prisma } from "@prisma/client";
import { ApiError } from "../utils/errors";
import { errorResponse } from "../utils/apiResponse";

export const errorHandler = (
  err: Error,
  req: Request,
  res: Response,
  _next: NextFunction
): void => {
  console.error(`[ERROR] ${req.method} ${req.originalUrl} - ${err.message}`);

  if (err instanceof ApiError) {
    res.status(err.statusCode).json(errorResponse(err.message, err.errors));
    return;
  }

  if (err instanceof Prisma.PrismaClientKnownRequestError) {
    if (err.code === "P2002") {
      res
        .status(409)
        .json(errorResponse("A record with the same unique value already exists."));
      return;
    }
    if (err.code === "P2025") {
      res.status(404).json(errorResponse("Record not found."));
      return;
    }
    res.status(400).json(errorResponse("Database operation failed."));
    return;
  }

  if (err instanceof SyntaxError) {
    res.status(400).json(errorResponse("Invalid request body."));
    return;
  }

  res.status(500).json(errorResponse("Internal server error."));
};
