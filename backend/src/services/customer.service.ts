import prisma from "../config/prisma";
import type { CreateCustomerInput, UpdateCustomerInput } from "../types";

export const customerService = {
  async getAll() {
    return prisma.customer.findMany({
      where: { isDeleted: false },
      orderBy: { createdAt: "desc" },
    });
  },

  async getById(id: string) {
    return prisma.customer.findFirst({
      where: { id, isDeleted: false },
      include: { contracts: { where: { isDeleted: false } } },
    });
  },

  async create(data: CreateCustomerInput) {
    return prisma.customer.create({ data });
  },

  async update(id: string, data: UpdateCustomerInput) {
    return prisma.customer.update({
      where: { id },
      data,
    });
  },

  async softDelete(id: string) {
    return prisma.customer.update({
      where: { id },
      data: { isDeleted: true },
    });
  },
};