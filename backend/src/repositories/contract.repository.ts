import type { Prisma } from "@prisma/client";
import prisma from "../config/prisma";

type DbClient = Prisma.TransactionClient | typeof prisma;

export interface ContractItemCreateData {
  service_id: string;
  item_name: string;
  unit_price: number;
  quantity: number;
  total: number;
  issue_date: Date;
  renewal_date: Date;
  status: string;
}

export interface ContractCreateData {
  contract_number: string;
  organization_id: string;
  customer_id: string;
  start_date: Date;
  end_date: Date;
  status: string;
  total: number;
}

export type ContractUpdateData = Partial<
  Omit<ContractCreateData, "contract_number">
>;

export interface ContractListQuery {
  organizationId: string;
  search?: string;
  status?: string;
  customerId?: string;
  dateFrom?: Date;
  dateTo?: Date;
  sortBy: string;
  sortOrder: "asc" | "desc";
  skip: number;
  take: number;
}

const CUSTOMER_BRIEF = {
  id: true,
  name: true,
  email: true,
  phone: true,
} as const;

export const contractRepository = {
  create(
    data: ContractCreateData,
    items: ContractItemCreateData[],
    client: DbClient = prisma
  ) {
    return client.contract.create({
      data: { ...data, items: { create: items } },
      include: { items: true },
    });
  },

  update(id: string, data: ContractUpdateData, client: DbClient = prisma) {
    return client.contract.update({ where: { id }, data });
  },

  findById(id: string, organizationId: string, client: DbClient = prisma) {
    return client.contract.findFirst({
      where: { id, organization_id: organizationId, deleted_at: null },
      include: {
        customer: true,
        items: {
          where: { deleted_at: null },
          include: { service: true },
        },
      },
    });
  },

  findByIdIncludingDeleted(id: string, client: DbClient = prisma) {
    return client.contract.findUnique({ where: { id } });
  },

  findMany(query: ContractListQuery, client: DbClient = prisma) {
    const {
      organizationId,
      search,
      status,
      customerId,
      dateFrom,
      dateTo,
      sortBy,
      sortOrder,
      skip,
      take,
    } = query;

    const term = search?.trim();

    return client.contract.findMany({
      where: {
        organization_id: organizationId,
        deleted_at: null,
        ...(status ? { status } : {}),
        ...(customerId ? { customer_id: customerId } : {}),
        ...(dateFrom || dateTo
          ? {
              start_date: {
                ...(dateFrom ? { gte: dateFrom } : {}),
                ...(dateTo ? { lte: dateTo } : {}),
              },
            }
          : {}),
        ...(term
          ? {
              OR: [
                { contract_number: { contains: term } },
                { customer: { name: { contains: term } } },
              ],
            }
          : {}),
      },
      orderBy: { [sortBy]: sortOrder } as Prisma.ContractOrderByWithRelationInput,
      skip,
      take,
      include: { customer: { select: CUSTOMER_BRIEF } },
    });
  },

  count(
    query: Omit<ContractListQuery, "sortBy" | "sortOrder" | "skip" | "take">,
    client: DbClient = prisma
  ) {
    const { organizationId, search, status, customerId, dateFrom, dateTo } =
      query;

    const term = search?.trim();

    return client.contract.count({
      where: {
        organization_id: organizationId,
        deleted_at: null,
        ...(status ? { status } : {}),
        ...(customerId ? { customer_id: customerId } : {}),
        ...(dateFrom || dateTo
          ? {
              start_date: {
                ...(dateFrom ? { gte: dateFrom } : {}),
                ...(dateTo ? { lte: dateTo } : {}),
              },
            }
          : {}),
        ...(term
          ? {
              OR: [
                { contract_number: { contains: term } },
                { customer: { name: { contains: term } } },
              ],
            }
          : {}),
      },
    });
  },

  softDelete(id: string, client: DbClient = prisma) {
    return client.contract.update({
      where: { id },
      data: { deleted_at: new Date() },
    });
  },

  restore(id: string, client: DbClient = prisma) {
    return client.contract.update({
      where: { id },
      data: { deleted_at: null },
    });
  },

  softDeleteItems(contractId: string, client: DbClient = prisma) {
    return client.contractItem.updateMany({
      where: { contract_id: contractId, deleted_at: null },
      data: { deleted_at: new Date() },
    });
  },

  softDeleteItemsNotIn(
    contractId: string,
    keepIds: string[],
    client: DbClient = prisma
  ) {
    return client.contractItem.updateMany({
      where: {
        contract_id: contractId,
        id: { notIn: keepIds },
        deleted_at: null,
      },
      data: { deleted_at: new Date() },
    });
  },

  restoreItems(contractId: string, client: DbClient = prisma) {
    return client.contractItem.updateMany({
      where: { contract_id: contractId },
      data: { deleted_at: null },
    });
  },
};
