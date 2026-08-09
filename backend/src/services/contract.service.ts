import type { Prisma } from "@prisma/client";
import prisma from "../config/prisma";
import { CONTRACT_ITEM_STATUS } from "../constants/status";
import { contractRepository } from "../repositories/contract.repository";
import { customerRepository } from "../repositories/customer.repository";
import { generateContractNumber } from "../utils/generateContractNumber";
import {
  BadRequestError,
  NotFoundError,
} from "../utils/errors";
import { getPaginationParams, buildPagination } from "../utils/pagination";
import { getSortParams } from "../utils/sort";
import type {
  CreateContractInput,
  UpdateContractInput,
} from "../validators/contract.validator";

type DbClient = Prisma.TransactionClient | typeof prisma;

export interface ContractListParams {
  page?: number;
  limit?: number;
  search?: string;
  status?: string;
  customerId?: string;
  dateFrom?: string;
  dateTo?: string;
  sortBy?: string;
  sortOrder?: string;
}

interface AuthContext {
  organizationId: string;
}

const CONTRACT_SORTABLE = [
  "contract_number",
  "start_date",
  "end_date",
  "total",
  "status",
  "created_at",
  "updated_at",
] as const;

const validateServices = async (
  organizationId: string,
  serviceIds: string[],
  client: DbClient = prisma
): Promise<void> => {
  const uniqueIds = [...new Set(serviceIds)];
  const services = await client.service.findMany({
    where: {
      organization_id: organizationId,
      id: { in: uniqueIds },
      deleted_at: null,
    },
    select: { id: true },
  });
  const found = new Set(services.map((service) => service.id));
  const missing = uniqueIds.filter((id) => !found.has(id));
  if (missing.length > 0) {
    throw new BadRequestError(
      "One or more services do not belong to your organization."
    );
  }
};

export const recalculateContractTotal = async (
  contractId: string,
  client: DbClient = prisma
): Promise<void> => {
  const aggregate = await client.contractItem.aggregate({
    where: { contract_id: contractId, deleted_at: null },
    _sum: { total: true },
  });
  await client.contract.update({
    where: { id: contractId },
    data: { total: aggregate._sum.total ?? 0 },
  });
};

export const contractService = {
  async listContracts(organizationId: string, query: ContractListParams) {
    const { page, limit, skip, take } = getPaginationParams(
      query.page,
      query.limit
    );
    const { sortBy, sortOrder } = getSortParams(
      query.sortBy,
      query.sortOrder,
      CONTRACT_SORTABLE
    );

    const common = {
      organizationId,
      search: query.search,
      status: query.status,
      customerId: query.customerId,
      dateFrom: query.dateFrom ? new Date(query.dateFrom) : undefined,
      dateTo: query.dateTo ? new Date(query.dateTo) : undefined,
    };

    const [contracts, total] = await Promise.all([
      contractRepository.findMany({
        ...common,
        sortBy,
        sortOrder,
        skip,
        take,
      }),
      contractRepository.count(common),
    ]);

    return {
      data: contracts,
      pagination: buildPagination(total, page, limit),
    };
  },

  async getContractById(organizationId: string, id: string) {
    const contract = await contractRepository.findById(id, organizationId);
    if (!contract) {
      throw new NotFoundError("Contract not found.");
    }
    return contract;
  },

  async createContract(actor: AuthContext, input: CreateContractInput) {
    const customer = await customerRepository.findById(
      input.customerId,
      actor.organizationId
    );
    if (!customer) {
      throw new NotFoundError("Customer not found.");
    }

    await validateServices(
      actor.organizationId,
      input.items.map((item) => item.serviceId)
    );

    const preparedItems = input.items.map((item) => {
      const total = item.quantity * item.unitPrice;
      return {
        service_id: item.serviceId,
        item_name: item.itemName,
        unit_price: item.unitPrice,
        quantity: item.quantity,
        total,
        issue_date: item.issueDate,
        renewal_date: item.renewalDate,
        status: item.status ?? CONTRACT_ITEM_STATUS.ACTIVE,
      };
    });

    const contractTotal = preparedItems.reduce(
      (sum, item) => sum + item.total,
      0
    );

    const contract = await prisma.$transaction(async (tx) => {
      const contractNumber = await generateContractNumber(
        actor.organizationId,
        tx
      );
      return contractRepository.create(
        {
          contract_number: contractNumber,
          organization_id: actor.organizationId,
          customer_id: input.customerId,
          start_date: input.startDate,
          end_date: input.endDate,
          status: input.status,
          total: contractTotal,
        },
        preparedItems,
        tx
      );
    });

    return contract;
  },

  async updateContract(
    actor: AuthContext,
    id: string,
    input: UpdateContractInput
  ) {
    const contract = await contractRepository.findById(id, actor.organizationId);
    if (!contract) {
      throw new NotFoundError("Contract not found.");
    }

    if (input.customerId && input.customerId !== contract.customer_id) {
      const customer = await customerRepository.findById(
        input.customerId,
        actor.organizationId
      );
      if (!customer) {
        throw new NotFoundError("Customer not found.");
      }
    }

    const contractData = {
      ...(input.customerId ? { customer_id: input.customerId } : {}),
      ...(input.startDate ? { start_date: input.startDate } : {}),
      ...(input.endDate ? { end_date: input.endDate } : {}),
      ...(input.status ? { status: input.status } : {}),
    };

    await prisma.$transaction(
      async (tx) => {
        if (input.items) {
          await validateServices(
            actor.organizationId,
            input.items.map((item) => item.serviceId),
            tx
          );

          const existingItems = await tx.contractItem.findMany({
            where: { contract_id: id, deleted_at: null },
            select: { id: true },
          });
          const existingIds = new Set(existingItems.map((item) => item.id));
          const keepIds: string[] = [];

          for (const item of input.items) {
            const total = item.quantity * item.unitPrice;
            if (item.id) {
              if (!existingIds.has(item.id)) {
                throw new BadRequestError(
                  `Item ${item.id} does not belong to this contract.`
                );
              }
              keepIds.push(item.id);
              await tx.contractItem.update({
                where: { id: item.id },
                data: {
                  service_id: item.serviceId,
                  item_name: item.itemName,
                  unit_price: item.unitPrice,
                  quantity: item.quantity,
                  total,
                  issue_date: item.issueDate,
                  renewal_date: item.renewalDate,
                  ...(item.status ? { status: item.status } : {}),
                },
              });
            } else {
              const created = await tx.contractItem.create({
                data: {
                  contract_id: id,
                  service_id: item.serviceId,
                  item_name: item.itemName,
                  unit_price: item.unitPrice,
                  quantity: item.quantity,
                  total,
                  issue_date: item.issueDate,
                  renewal_date: item.renewalDate,
                  status: item.status ?? CONTRACT_ITEM_STATUS.ACTIVE,
                },
              });
              keepIds.push(created.id);
            }
          }

          await contractRepository.softDeleteItemsNotIn(id, keepIds, tx);
        }

        await recalculateContractTotal(id, tx);

        if (Object.keys(contractData).length > 0) {
          await contractRepository.update(id, contractData, tx);
        }
      },
      { timeout: 15000 }
    );

    return contractRepository.findById(id, actor.organizationId);
  },

  async deleteContract(actor: AuthContext, id: string) {
    const contract = await contractRepository.findById(id, actor.organizationId);
    if (!contract) {
      throw new NotFoundError("Contract not found.");
    }

    await prisma.$transaction(async (tx) => {
      await contractRepository.softDeleteItems(id, tx);
      await contractRepository.softDelete(id, tx);
    });

    return { id };
  },

  async restoreContract(actor: AuthContext, id: string) {
    const contract = await contractRepository.findByIdIncludingDeleted(id);
    if (!contract || contract.organization_id !== actor.organizationId) {
      throw new NotFoundError("Contract not found.");
    }

    await prisma.$transaction(async (tx) => {
      await contractRepository.restoreItems(id, tx);
      await contractRepository.restore(id, tx);
    });

    return contractRepository.findById(id, actor.organizationId);
  },
};
