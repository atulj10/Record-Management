import prisma from "../config/prisma";
import type { CreateContractInput } from "../types";

export const contractService = {
  async getAll() {
    return prisma.contract.findMany({
      where: { isDeleted: false },
      include: { customer: true, items: true },
      orderBy: { createdAt: "desc" },
    });
  },

  async getById(id: string) {
    return prisma.contract.findFirst({
      where: { id, isDeleted: false },
      include: { customer: true, items: true },
    });
  },

  async create(data: CreateContractInput) {
    const { items, ...contractData } = data;
    return prisma.contract.create({
      data: {
        ...contractData,
        items: {
          create: items.map((item) => ({
            ...item,
            totalPrice: item.quantity * item.unitPrice,
          })),
        },
      },
      include: { items: true },
    });
  },

  async update(id: string, data: Partial<CreateContractInput>) {
    const { items, ...contractData } = data;
    if (items) {
      await prisma.contractItem.deleteMany({ where: { contractId: id } });
    }
    return prisma.contract.update({
      where: { id },
      data: {
        ...contractData,
        ...(items && {
          items: {
            create: items.map((item) => ({
              ...item,
              totalPrice: item.quantity * item.unitPrice,
            })),
          },
        }),
      },
      include: { items: true },
    });
  },

  async softDelete(id: string) {
    return prisma.contract.update({
      where: { id },
      data: { isDeleted: true },
    });
  },
};