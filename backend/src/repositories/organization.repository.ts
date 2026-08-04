import type { Prisma } from "@prisma/client";
import prisma from "../config/prisma";

type DbClient = Prisma.TransactionClient | typeof prisma;

export interface OrganizationCreateData {
  name: string;
  abbreviation: string;
  email: string;
  phone?: string | null;
  address?: string | null;
}

export type OrganizationUpdateData = Partial<OrganizationCreateData>;

export const organizationRepository = {
  create(data: OrganizationCreateData, client: DbClient = prisma) {
    return client.organization.create({ data });
  },

  findById(id: string, client: DbClient = prisma) {
    return client.organization.findFirst({
      where: { id, deleted_at: null },
    });
  },

  findByEmail(email: string, client: DbClient = prisma) {
    return client.organization.findFirst({
      where: { email, deleted_at: null },
    });
  },

  update(
    id: string,
    data: OrganizationUpdateData,
    client: DbClient = prisma
  ) {
    return client.organization.update({ where: { id }, data });
  },

  softDelete(id: string, client: DbClient = prisma) {
    return client.organization.update({
      where: { id },
      data: { deleted_at: new Date() },
    });
  },
};
