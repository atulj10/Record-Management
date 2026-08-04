import type { Prisma } from "@prisma/client";
import prisma from "../config/prisma";
import { buildSearchFilter } from "../utils/search";

type DbClient = Prisma.TransactionClient | typeof prisma;

export interface UserCreateData {
  organization_id: string;
  name: string;
  email: string;
  password: string;
  role: string;
}

export type UserUpdateData = Partial<
  Pick<UserCreateData, "name" | "password" | "role">
> & { email?: string };

export interface UserListQuery {
  organizationId: string;
  search?: string;
  role?: string;
  sortBy: string;
  sortOrder: "asc" | "desc";
  skip: number;
  take: number;
}

const USER_SELECT = {
  id: true,
  organization_id: true,
  name: true,
  email: true,
  role: true,
  created_at: true,
  updated_at: true,
  deleted_at: true,
} as const;

export const userRepository = {
  create(data: UserCreateData, client: DbClient = prisma) {
    return client.user.create({ data, select: USER_SELECT });
  },

  update(
    id: string,
    data: UserUpdateData,
    client: DbClient = prisma
  ) {
    return client.user.update({ where: { id }, data, select: USER_SELECT });
  },

  findById(id: string, client: DbClient = prisma) {
    return client.user.findFirst({
      where: { id, deleted_at: null },
      select: USER_SELECT,
    });
  },

  findByIdIncludingDeleted(id: string, client: DbClient = prisma) {
    return client.user.findUnique({ where: { id }, select: USER_SELECT });
  },

  findByEmail(email: string, client: DbClient = prisma) {
    return client.user.findFirst({
      where: { email, deleted_at: null },
      select: USER_SELECT,
    });
  },

  findByEmailIncludingDeleted(email: string, client: DbClient = prisma) {
    return client.user.findFirst({ where: { email }, select: USER_SELECT });
  },

  findByEmailWithPassword(email: string, client: DbClient = prisma) {
    return client.user.findFirst({ where: { email, deleted_at: null } });
  },

  findMany(query: UserListQuery, client: DbClient = prisma) {
    const { organizationId, search, role, sortBy, sortOrder, skip, take } =
      query;
    const searchFilter = buildSearchFilter(["name", "email"], search);
    return client.user.findMany({
      where: {
        organization_id: organizationId,
        deleted_at: null,
        ...(role ? { role } : {}),
        ...(searchFilter ?? {}),
      },
      orderBy: { [sortBy]: sortOrder } as Prisma.UserOrderByWithRelationInput,
      skip,
      take,
      select: USER_SELECT,
    });
  },

  count(
    query: Omit<UserListQuery, "sortBy" | "sortOrder" | "skip" | "take">,
    client: DbClient = prisma
  ) {
    const { organizationId, search, role } = query;
    const searchFilter = buildSearchFilter(["name", "email"], search);
    return client.user.count({
      where: {
        organization_id: organizationId,
        deleted_at: null,
        ...(role ? { role } : {}),
        ...(searchFilter ?? {}),
      },
    });
  },

  countByRole(
    organizationId: string,
    role: string,
    client: DbClient = prisma
  ) {
    return client.user.count({
      where: { organization_id: organizationId, role, deleted_at: null },
    });
  },

  softDelete(id: string, client: DbClient = prisma) {
    return client.user.update({
      where: { id },
      data: { deleted_at: new Date() },
    });
  },

  restore(id: string, client: DbClient = prisma) {
    return client.user.update({
      where: { id },
      data: { deleted_at: null },
    });
  },
};
