import { Request, Response, NextFunction } from "express";
import { customerService } from "../services/customer.service";
import { customerSchema } from "../types";

export const customerController = {
  async getAll(_req: Request, res: Response, next: NextFunction) {
    try {
      const customers = await customerService.getAll();
      res.json({ success: true, data: customers });
    } catch (error) {
      next(error);
    }
  },

  async getById(req: Request, res: Response, next: NextFunction) {
    try {
      const customer = await customerService.getById(req.params.id);
      if (!customer) {
        return res.status(404).json({ success: false, message: "Customer not found" });
      }
      res.json({ success: true, data: customer });
    } catch (error) {
      next(error);
    }
  },

  async create(req: Request, res: Response, next: NextFunction) {
    try {
      const parsed = customerSchema.safeParse(req.body);
      if (!parsed.success) {
        return res.status(400).json({
          success: false,
          message: "Validation failed",
          errors: parsed.error.flatten().fieldErrors,
        });
      }
      const customer = await customerService.create(parsed.data);
      res.status(201).json({ success: true, data: customer });
    } catch (error) {
      next(error);
    }
  },

  async update(req: Request, res: Response, next: NextFunction) {
    try {
      const parsed = customerSchema.partial().safeParse(req.body);
      if (!parsed.success) {
        return res.status(400).json({
          success: false,
          message: "Validation failed",
          errors: parsed.error.flatten().fieldErrors,
        });
      }
      const customer = await customerService.update(req.params.id, parsed.data);
      res.json({ success: true, data: customer });
    } catch (error) {
      next(error);
    }
  },

  async delete(req: Request, res: Response, next: NextFunction) {
    try {
      await customerService.softDelete(req.params.id);
      res.json({ success: true, message: "Customer deleted" });
    } catch (error) {
      next(error);
    }
  },
};