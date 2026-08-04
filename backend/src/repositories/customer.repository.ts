import type { Prisma } from "@prisma/client";
import prisma from "../config/prisma";
import { buildSearchFilter } from "../utils/search";

type DbClient = Prisma.TransactionClient | typeof prisma;

export interface CustomerCreateData {
  organization_id: string;
  name: string;
  email?: string | null;
  phone?: string | null;
  address?: string | null;
}

export type CustomerUpdateData = Partial<
  Omit<CustomerCreateData, "organization_id">
>;

export interface CustomerListQuery {
  organizationId: string;
  search?: string;
  name?: string;
  email?: string;
  sortBy: string;
  sortOrder: "asc" | "desc";
  skip: number;
  take: number;
}

export const customerRepository = {
  create(data: CustomerCreateData, client: DbClient = prisma) {
    return client.customer.create({ data });
  },

  update(
    id: string,
    data: CustomerUpdateData,
    client: DbClient = prisma
  ) {
    return client.customer.update({ where: { id }, data });
  },

  findById(id: string, organizationId: string, client: DbClient = prisma) {
    return client.customer.findFirst({
      where: { id, organization_id: organizationId, deleted_at: null },
      include: {
        contracts: { where: { deleted_at: null }, orderBy: { created_at: "desc" } },
      },
    });
  },

  findByIdIncludingDeleted(id: string, client: DbClient = prisma) {
    return client.customer.findUnique({ where: { id } });
  },

  findMany(query: CustomerListQuery, client: DbClient = prisma) {
    const { organizationId, search, name, email, sortBy, sortOrder, skip, take } =
      query;
    const searchFilter = buildSearchFilter(["name", "email", "phone"], search);
    return client.customer.findMany({
      where: {
        organization_id: organizationId,
        deleted_at: null,
        ...(name ? { name: { contains: name } } : {}),
        ...(email ? { email: { contains: email } } : {}),
        ...(searchFilter ?? {}),
      },
      orderBy: { [sortBy]: sortOrder } as Prisma.CustomerOrderByWithRelationInput,
      skip,
      take,
    });
  },

  count(
    query: Omit<CustomerListQuery, "sortBy" | "sortOrder" | "skip" | "take">,
    client: DbClient = prisma
  ) {
    const { organizationId, search, name, email } = query;
    const searchFilter = buildSearchFilter(["name", "email", "phone"], search);
    return client.customer.count({
      where: {
        organization_id: organizationId,
        deleted_at: null,
        ...(name ? { name: { contains: name } } : {}),
        ...(email ? { email: { contains: email } } : {}),
        ...(searchFilter ?? {}),
      },
    });
  },

  softDelete(id: string, client: DbClient = prisma) {
    return client.customer.update({
      where: { id },
      data: { deleted_at: new Date() },
    });
  },

  restore(id: string, client: DbClient = prisma) {
    return client.customer.update({
      where: { id },
      data: { deleted_at: null },
    });
  },
};
