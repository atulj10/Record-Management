import type { NextFunction, Request, Response } from "express";
import { NotFoundError } from "../utils/errors";

export const notFound = (
  _req: Request,
  _res: Response,
  next: NextFunction
): void => {
  next(new NotFoundError("Route not found."));
};
