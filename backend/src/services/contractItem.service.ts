import prisma from "../config/prisma";
import { CONTRACT_ITEM_STATUS } from "../constants/status";
import { contractItemRepository } from "../repositories/contractItem.repository";
import { contractRepository } from "../repositories/contract.repository";
import type { ContractItemUpdateData } from "../repositories/contractItem.repository";
import { recalculateContractTotal } from "./contract.service";
import {
  BadRequestError,
  NotFoundError,
} from "../utils/errors";
import { getPaginationParams, buildPagination } from "../utils/pagination";
import { getSortParams } from "../utils/sort";
import type {
  CreateContractItemInput,
  UpdateContractItemInput,
} from "../validators/contractItem.validator";

export interface ContractItemListParams {
  page?: number;
  limit?: number;
  search?: string;
  status?: string;
  contractId?: string;
  renewalBefore?: string;
  renewalAfter?: string;
  issueBefore?: string;
  issueAfter?: string;
  sortBy?: string;
  sortOrder?: string;
}

interface AuthContext {
  organizationId: string;
}

const CONTRACT_ITEM_SORTABLE = [
  "item_name",
  "unit_price",
  "quantity",
  "total",
  "issue_date",
  "renewal_date",
  "status",
  "created_at",
  "updated_at",
] as const;

const validateService = async (
  organizationId: string,
  serviceId: string
): Promise<void> => {
  const service = await prisma.service.findFirst({
    where: {
      id: serviceId,
      organization_id: organizationId,
      deleted_at: null,
    },
    select: { id: true },
  });
  if (!service) {
    throw new BadRequestError(
      "The service does not belong to your organization."
    );
  }
};

export const contractItemService = {
  async listContractItems(
    organizationId: string,
    query: ContractItemListParams
  ) {
    const { page, limit, skip, take } = getPaginationParams(
      query.page,
      query.limit
    );
    const { sortBy, sortOrder } = getSortParams(
      query.sortBy,
      query.sortOrder,
      CONTRACT_ITEM_SORTABLE
    );

    const common = {
      organizationId,
      search: query.search,
      status: query.status,
      contractId: query.contractId,
      renewalBefore: query.renewalBefore
        ? new Date(query.renewalBefore)
        : undefined,
      renewalAfter: query.renewalAfter
        ? new Date(query.renewalAfter)
        : undefined,
      issueBefore: query.issueBefore ? new Date(query.issueBefore) : undefined,
      issueAfter: query.issueAfter ? new Date(query.issueAfter) : undefined,
    };

    const [items, total] = await Promise.all([
      contractItemRepository.findMany({
        ...common,
        sortBy,
        sortOrder,
        skip,
        take,
      }),
      contractItemRepository.count(common),
    ]);

    return {
      data: items,
      pagination: buildPagination(total, page, limit),
    };
  },

  async getContractItemById(organizationId: string, id: string) {
    const item = await contractItemRepository.findById(id, organizationId);
    if (!item) {
      throw new NotFoundError("Contract item not found.");
    }
    return item;
  },

  async createContractItem(
    actor: AuthContext,
    input: CreateContractItemInput
  ) {
    const contract = await contractRepository.findById(
      input.contractId,
      actor.organizationId
    );
    if (!contract) {
      throw new NotFoundError("Contract not found.");
    }

    await validateService(actor.organizationId, input.serviceId);

    const total = input.quantity * input.unitPrice;

    return prisma.$transaction(async (tx) => {
      const created = await contractItemRepository.create(
        {
          contract_id: input.contractId,
          service_id: input.serviceId,
          item_name: input.itemName,
          unit_price: input.unitPrice,
          quantity: input.quantity,
          total,
          issue_date: input.issueDate,
          renewal_date: input.renewalDate,
          status: input.status ?? CONTRACT_ITEM_STATUS.ACTIVE,
        },
        tx
      );
      await recalculateContractTotal(input.contractId, tx);
      return created;
    });
  },

  async updateContractItem(
    actor: AuthContext,
    id: string,
    input: UpdateContractItemInput
  ) {
    const item = await contractItemRepository.findById(id, actor.organizationId);
    if (!item) {
      throw new NotFoundError("Contract item not found.");
    }

    if (input.serviceId) {
      await validateService(actor.organizationId, input.serviceId);
    }

    const data: ContractItemUpdateData = {
      ...(input.serviceId !== undefined ? { service_id: input.serviceId } : {}),
      ...(input.itemName !== undefined ? { item_name: input.itemName } : {}),
      ...(input.unitPrice !== undefined ? { unit_price: input.unitPrice } : {}),
      ...(input.quantity !== undefined ? { quantity: input.quantity } : {}),
      ...(input.issueDate !== undefined ? { issue_date: input.issueDate } : {}),
      ...(input.renewalDate !== undefined
        ? { renewal_date: input.renewalDate }
        : {}),
      ...(input.status !== undefined ? { status: input.status } : {}),
    };

    if (input.quantity !== undefined || input.unitPrice !== undefined) {
      const quantity = input.quantity ?? item.quantity;
      const unitPrice = input.unitPrice ?? item.unit_price;
      data.total = quantity * unitPrice;
    }

    await prisma.$transaction(async (tx) => {
      await contractItemRepository.update(id, data, tx);
      await recalculateContractTotal(item.contract_id, tx);
    });

    return contractItemRepository.findById(id, actor.organizationId);
  },

  async deleteContractItem(actor: AuthContext, id: string) {
    const item = await contractItemRepository.findById(id, actor.organizationId);
    if (!item) {
      throw new NotFoundError("Contract item not found.");
    }

    await prisma.$transaction(async (tx) => {
      await contractItemRepository.softDelete(id, tx);
      await recalculateContractTotal(item.contract_id, tx);
    });

    return { id };
  },

  async restoreContractItem(actor: AuthContext, id: string) {
    const item = await contractItemRepository.findByIdIncludingDeleted(id);
    if (!item) {
      throw new NotFoundError("Contract item not found.");
    }

    const contract = await contractRepository.findById(
      item.contract_id,
      actor.organizationId
    );
    if (!contract) {
      throw new NotFoundError("Contract item not found.");
    }

    await prisma.$transaction(async (tx) => {
      await contractItemRepository.restore(id, tx);
      await recalculateContractTotal(item.contract_id, tx);
    });

    return contractItemRepository.findById(id, actor.organizationId);
  },
};
