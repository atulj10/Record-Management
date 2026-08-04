import { customerRepository } from "../repositories/customer.repository";
import { NotFoundError } from "../utils/errors";
import { getPaginationParams, buildPagination } from "../utils/pagination";
import { getSortParams } from "../utils/sort";
import type {
  CreateCustomerInput,
  UpdateCustomerInput,
} from "../validators/customer.validator";

export interface CustomerListParams {
  page?: number;
  limit?: number;
  search?: string;
  name?: string;
  email?: string;
  sortBy?: string;
  sortOrder?: string;
}

const CUSTOMER_SORTABLE = [
  "name",
  "email",
  "phone",
  "created_at",
  "updated_at",
] as const;

const emptyToNull = (value?: string): string | null | undefined =>
  value === undefined ? undefined : value || null;

export const customerService = {
  async listCustomers(organizationId: string, query: CustomerListParams) {
    const { page, limit, skip, take } = getPaginationParams(
      query.page,
      query.limit
    );
    const { sortBy, sortOrder } = getSortParams(
      query.sortBy,
      query.sortOrder,
      CUSTOMER_SORTABLE
    );

    const common = {
      organizationId,
      search: query.search,
      name: query.name,
      email: query.email,
    };

    const [customers, total] = await Promise.all([
      customerRepository.findMany({ ...common, sortBy, sortOrder, skip, take }),
      customerRepository.count(common),
    ]);

    return {
      data: customers,
      pagination: buildPagination(total, page, limit),
    };
  },

  async getCustomerById(organizationId: string, id: string) {
    const customer = await customerRepository.findById(id, organizationId);
    if (!customer) {
      throw new NotFoundError("Customer not found.");
    }
    return customer;
  },

  async createCustomer(organizationId: string, input: CreateCustomerInput) {
    return customerRepository.create({
      organization_id: organizationId,
      name: input.name,
      email: emptyToNull(input.email),
      phone: emptyToNull(input.phone),
      address: emptyToNull(input.address),
    });
  },

  async updateCustomer(
    organizationId: string,
    id: string,
    input: UpdateCustomerInput
  ) {
    const customer = await customerRepository.findById(id, organizationId);
    if (!customer) {
      throw new NotFoundError("Customer not found.");
    }

    return customerRepository.update(id, {
      ...(input.name !== undefined ? { name: input.name } : {}),
      ...(input.email !== undefined
        ? { email: emptyToNull(input.email) }
        : {}),
      ...(input.phone !== undefined ? { phone: emptyToNull(input.phone) } : {}),
      ...(input.address !== undefined
        ? { address: emptyToNull(input.address) }
        : {}),
    });
  },

  async deleteCustomer(organizationId: string, id: string) {
    const customer = await customerRepository.findById(id, organizationId);
    if (!customer) {
      throw new NotFoundError("Customer not found.");
    }
    return customerRepository.softDelete(id);
  },

  async restoreCustomer(organizationId: string, id: string) {
    const customer = await customerRepository.findByIdIncludingDeleted(id);
    if (!customer || customer.organization_id !== organizationId) {
      throw new NotFoundError("Customer not found.");
    }
    return customerRepository.restore(id);
  },
};
