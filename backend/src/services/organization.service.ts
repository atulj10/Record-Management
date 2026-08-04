import prisma from "../config/prisma";
import { organizationRepository } from "../repositories/organization.repository";
import { NotFoundError } from "../utils/errors";
import type { UpdateOrganizationInput } from "../validators/organization.validator";

export const organizationService = {
  async getOrganization(organizationId: string) {
    const organization = await organizationRepository.findById(organizationId);
    if (!organization) {
      throw new NotFoundError("Organization not found.");
    }
    return organization;
  },

  async updateOrganization(
    organizationId: string,
    input: UpdateOrganizationInput
  ) {
    const organization = await organizationRepository.findById(organizationId);
    if (!organization) {
      throw new NotFoundError("Organization not found.");
    }

    const data = {
      ...(input.name !== undefined ? { name: input.name } : {}),
      ...(input.abbreviation !== undefined
        ? { abbreviation: input.abbreviation.toUpperCase() }
        : {}),
      ...(input.email !== undefined ? { email: input.email } : {}),
      ...(input.phone !== undefined ? { phone: input.phone } : {}),
      ...(input.address !== undefined ? { address: input.address } : {}),
    };

    return organizationRepository.update(organizationId, data);
  },

  async deleteOrganization(organizationId: string) {
    const organization = await organizationRepository.findById(organizationId);
    if (!organization) {
      throw new NotFoundError("Organization not found.");
    }

    await prisma.$transaction(async (tx) => {
      const contracts = await tx.contract.findMany({
        where: { organization_id: organizationId, deleted_at: null },
        select: { id: true },
      });
      const contractIds = contracts.map((contract) => contract.id);
      const now = new Date();

      if (contractIds.length > 0) {
        await tx.contractItem.updateMany({
          where: { contract_id: { in: contractIds }, deleted_at: null },
          data: { deleted_at: now },
        });
      }
      await tx.contract.updateMany({
        where: { organization_id: organizationId, deleted_at: null },
        data: { deleted_at: now },
      });
      await tx.customer.updateMany({
        where: { organization_id: organizationId, deleted_at: null },
        data: { deleted_at: now },
      });
      await tx.service.updateMany({
        where: { organization_id: organizationId, deleted_at: null },
        data: { deleted_at: now },
      });
      await tx.user.updateMany({
        where: { organization_id: organizationId, deleted_at: null },
        data: { deleted_at: now },
      });
      await organizationRepository.softDelete(organizationId, tx);
    });

    return { id: organizationId };
  },
};
