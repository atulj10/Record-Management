import type { Prisma } from "@prisma/client";
import prisma from "../config/prisma";
import { buildSearchFilter } from "../utils/search";

type DbClient = Prisma.TransactionClient | typeof prisma;

export interface ContractItemCreateData {
  contract_id: string;
  service_id: string;
  item_name: string;
  unit_price: number;
  quantity: number;
  total: number;
  issue_date: Date;
  renewal_date: Date;
  status: string;
}

export type ContractItemUpdateData = Partial<
  Omit<ContractItemCreateData, "contract_id">
>;

export interface ContractItemListQuery {
  organizationId: string;
  search?: string;
  status?: string;
  contractId?: string;
  renewalBefore?: Date;
  renewalAfter?: Date;
  issueBefore?: Date;
  issueAfter?: Date;
  sortBy: string;
  sortOrder: "asc" | "desc";
  skip: number;
  take: number;
}

const CONTRACT_BRIEF = {
  id: true,
  contract_number: true,
  status: true,
} as const;

export const contractItemRepository = {
  create(data: ContractItemCreateData, client: DbClient = prisma) {
    return client.contractItem.create({ data });
  },

  update(
    id: string,
    data: ContractItemUpdateData,
    client: DbClient = prisma
  ) {
    return client.contractItem.update({ where: { id }, data });
  },

  findById(id: string, organizationId: string, client: DbClient = prisma) {
    return client.contractItem.findFirst({
      where: {
        id,
        deleted_at: null,
        contract: { organization_id: organizationId },
      },
      include: { contract: { select: CONTRACT_BRIEF }, service: true },
    });
  },

  findByIdIncludingDeleted(id: string, client: DbClient = prisma) {
    return client.contractItem.findUnique({ where: { id } });
  },

  findMany(query: ContractItemListQuery, client: DbClient = prisma) {
    const {
      organizationId,
      search,
      status,
      contractId,
      renewalBefore,
      renewalAfter,
      issueBefore,
      issueAfter,
      sortBy,
      sortOrder,
      skip,
      take,
    } = query;
    const searchFilter = buildSearchFilter(["item_name"], search);

    return client.contractItem.findMany({
      where: {
        deleted_at: null,
        contract: { organization_id: organizationId },
        ...(status ? { status } : {}),
        ...(contractId ? { contract_id: contractId } : {}),
        ...(renewalBefore || renewalAfter
          ? {
              renewal_date: {
                ...(renewalAfter ? { gte: renewalAfter } : {}),
                ...(renewalBefore ? { lte: renewalBefore } : {}),
              },
            }
          : {}),
        ...(issueBefore || issueAfter
          ? {
              issue_date: {
                ...(issueAfter ? { gte: issueAfter } : {}),
                ...(issueBefore ? { lte: issueBefore } : {}),
              },
            }
          : {}),
        ...(searchFilter ?? {}),
      },
      orderBy: { [sortBy]: sortOrder } as Prisma.ContractItemOrderByWithRelationInput,
      skip,
      take,
      include: {
        contract: { select: CONTRACT_BRIEF },
        service: true,
      },
    });
  },

  count(
    query: Omit<
      ContractItemListQuery,
      "sortBy" | "sortOrder" | "skip" | "take"
    >,
    client: DbClient = prisma
  ) {
    const {
      organizationId,
      search,
      status,
      contractId,
      renewalBefore,
      renewalAfter,
      issueBefore,
      issueAfter,
    } = query;
    const searchFilter = buildSearchFilter(["item_name"], search);

    return client.contractItem.count({
      where: {
        deleted_at: null,
        contract: { organization_id: organizationId },
        ...(status ? { status } : {}),
        ...(contractId ? { contract_id: contractId } : {}),
        ...(renewalBefore || renewalAfter
          ? {
              renewal_date: {
                ...(renewalAfter ? { gte: renewalAfter } : {}),
                ...(renewalBefore ? { lte: renewalBefore } : {}),
              },
            }
          : {}),
        ...(issueBefore || issueAfter
          ? {
              issue_date: {
                ...(issueAfter ? { gte: issueAfter } : {}),
                ...(issueBefore ? { lte: issueBefore } : {}),
              },
            }
          : {}),
        ...(searchFilter ?? {}),
      },
    });
  },

  softDelete(id: string, client: DbClient = prisma) {
    return client.contractItem.update({
      where: { id },
      data: { deleted_at: new Date() },
    });
  },

  restore(id: string, client: DbClient = prisma) {
    return client.contractItem.update({
      where: { id },
      data: { deleted_at: null },
    });
  },
};
