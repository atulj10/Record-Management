import { Request, Response, NextFunction } from "express";
import { contractService } from "../services/contract.service";
import { contractSchema } from "../types";

export const contractController = {
  async getAll(_req: Request, res: Response, next: NextFunction) {
    try {
      const contracts = await contractService.getAll();
      res.json({ success: true, data: contracts });
    } catch (error) {
      next(error);
    }
  },

  async getById(req: Request, res: Response, next: NextFunction) {
    try {
      const contract = await contractService.getById(req.params.id);
      if (!contract) {
        return res.status(404).json({ success: false, message: "Contract not found" });
      }
      res.json({ success: true, data: contract });
    } catch (error) {
      next(error);
    }
  },

  async create(req: Request, res: Response, next: NextFunction) {
    try {
      const parsed = contractSchema.safeParse(req.body);
      if (!parsed.success) {
        return res.status(400).json({
          success: false,
          message: "Validation failed",
          errors: parsed.error.flatten().fieldErrors,
        });
      }
      const contract = await contractService.create(parsed.data);
      res.status(201).json({ success: true, data: contract });
    } catch (error) {
      next(error);
    }
  },

  async update(req: Request, res: Response, next: NextFunction) {
    try {
      const parsed = contractSchema.partial().safeParse(req.body);
      if (!parsed.success) {
        return res.status(400).json({
          success: false,
          message: "Validation failed",
          errors: parsed.error.flatten().fieldErrors,
        });
      }
      const contract = await contractService.update(req.params.id, parsed.data);
      res.json({ success: true, data: contract });
    } catch (error) {
      next(error);
    }
  },

  async delete(req: Request, res: Response, next: NextFunction) {
    try {
      await contractService.softDelete(req.params.id);
      res.json({ success: true, message: "Contract deleted" });
    } catch (error) {
      next(error);
    }
  },
};