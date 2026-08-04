import { serviceRepository } from "../repositories/service.repository";
import { NotFoundError } from "../utils/errors";
import { getPaginationParams, buildPagination } from "../utils/pagination";
import { getSortParams } from "../utils/sort";
import type {
  CreateServiceInput,
  UpdateServiceInput,
} from "../validators/service.validator";

export interface ServiceListParams {
  page?: number;
  limit?: number;
  search?: string;
  name?: string;
  sortBy?: string;
  sortOrder?: string;
}

const SERVICE_SORTABLE = [
  "name",
  "color",
  "created_at",
  "updated_at",
] as const;

export const serviceService = {
  async listServices(organizationId: string, query: ServiceListParams) {
    const { page, limit, skip, take } = getPaginationParams(
      query.page,
      query.limit
    );
    const { sortBy, sortOrder } = getSortParams(
      query.sortBy,
      query.sortOrder,
      SERVICE_SORTABLE
    );

    const common = { organizationId, search: query.search, name: query.name };

    const [services, total] = await Promise.all([
      serviceRepository.findMany({ ...common, sortBy, sortOrder, skip, take }),
      serviceRepository.count(common),
    ]);

    return {
      data: services,
      pagination: buildPagination(total, page, limit),
    };
  },

  async getServiceById(organizationId: string, id: string) {
    const service = await serviceRepository.findById(id, organizationId);
    if (!service) {
      throw new NotFoundError("Service not found.");
    }
    return service;
  },

  async createService(organizationId: string, input: CreateServiceInput) {
    return serviceRepository.create({
      organization_id: organizationId,
      name: input.name,
      description: input.description ?? null,
      color: input.color ?? null,
    });
  },

  async updateService(
    organizationId: string,
    id: string,
    input: UpdateServiceInput
  ) {
    const service = await serviceRepository.findById(id, organizationId);
    if (!service) {
      throw new NotFoundError("Service not found.");
    }

    return serviceRepository.update(id, {
      ...(input.name !== undefined ? { name: input.name } : {}),
      ...(input.description !== undefined
        ? { description: input.description }
        : {}),
      ...(input.color !== undefined ? { color: input.color } : {}),
    });
  },

  async deleteService(organizationId: string, id: string) {
    const service = await serviceRepository.findById(id, organizationId);
    if (!service) {
      throw new NotFoundError("Service not found.");
    }
    return serviceRepository.softDelete(id);
  },

  async restoreService(organizationId: string, id: string) {
    const service = await serviceRepository.findByIdIncludingDeleted(id);
    if (!service || service.organization_id !== organizationId) {
      throw new NotFoundError("Service not found.");
    }
    return serviceRepository.restore(id);
  },
};
