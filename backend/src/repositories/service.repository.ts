import type { Prisma } from "@prisma/client";
import prisma from "../config/prisma";
import { buildSearchFilter } from "../utils/search";

type DbClient = Prisma.TransactionClient | typeof prisma;

export interface ServiceCreateData {
  organization_id: string;
  name: string;
  description?: string | null;
  color?: string | null;
}

export type ServiceUpdateData = Partial<Omit<ServiceCreateData, "organization_id">>;

export interface ServiceListQuery {
  organizationId: string;
  search?: string;
  name?: string;
  sortBy: string;
  sortOrder: "asc" | "desc";
  skip: number;
  take: number;
}

export const serviceRepository = {
  create(data: ServiceCreateData, client: DbClient = prisma) {
    return client.service.create({ data });
  },

  update(
    id: string,
    data: ServiceUpdateData,
    client: DbClient = prisma
  ) {
    return client.service.update({ where: { id }, data });
  },

  findById(id: string, organizationId: string, client: DbClient = prisma) {
    return client.service.findFirst({
      where: { id, organization_id: organizationId, deleted_at: null },
    });
  },

  findByIdIncludingDeleted(id: string, client: DbClient = prisma) {
    return client.service.findUnique({ where: { id } });
  },

  findMany(query: ServiceListQuery, client: DbClient = prisma) {
    const { organizationId, search, name, sortBy, sortOrder, skip, take } =
      query;
    const searchFilter = buildSearchFilter(["name", "description"], search);
    return client.service.findMany({
      where: {
        organization_id: organizationId,
        deleted_at: null,
        ...(name ? { name: { contains: name } } : {}),
        ...(searchFilter ?? {}),
      },
      orderBy: { [sortBy]: sortOrder } as Prisma.ServiceOrderByWithRelationInput,
      skip,
      take,
    });
  },

  count(
    query: Omit<ServiceListQuery, "sortBy" | "sortOrder" | "skip" | "take">,
    client: DbClient = prisma
  ) {
    const { organizationId, search, name } = query;
    const searchFilter = buildSearchFilter(["name", "description"], search);
    return client.service.count({
      where: {
        organization_id: organizationId,
        deleted_at: null,
        ...(name ? { name: { contains: name } } : {}),
        ...(searchFilter ?? {}),
      },
    });
  },

  softDelete(id: string, client: DbClient = prisma) {
    return client.service.update({
      where: { id },
      data: { deleted_at: new Date() },
    });
  },

  restore(id: string, client: DbClient = prisma) {
    return client.service.update({
      where: { id },
      data: { deleted_at: null },
    });
  },
};
