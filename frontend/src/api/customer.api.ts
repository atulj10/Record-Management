import { api } from "./axios";
import type { ApiResponse, Customer, PaginatedData, SortOrder } from "@/types";

export interface CustomerListParams {
  page?: number;
  limit?: number;
  search?: string;
  sortBy?: string;
  sortOrder?: SortOrder;
}

export interface CreateCustomerPayload {
  name: string;
  email?: string;
  phone?: string;
  address?: string;
}

export interface UpdateCustomerPayload {
  name?: string;
  email?: string;
  phone?: string;
  address?: string;
}

export const customerApi = {
  async list(params: CustomerListParams): Promise<PaginatedData<Customer>> {
    const { data } = await api.get<ApiResponse<Customer[]>>("/customers", {
      params,
    });
    return { data: data.data, pagination: data.pagination! };
  },

  async detail(id: string) {
    const { data } = await api.get<ApiResponse<Customer>>(`/customers/${id}`);
    return data.data;
  },

  async create(payload: CreateCustomerPayload) {
    const { data } = await api.post<ApiResponse<Customer>>("/customers", payload);
    return data.data;
  },

  async update(id: string, payload: UpdateCustomerPayload) {
    const { data } = await api.put<ApiResponse<Customer>>(
      `/customers/${id}`,
      payload
    );
    return data.data;
  },

  async delete(id: string) {
    const { data } = await api.delete<ApiResponse<{ id: string }>>(
      `/customers/${id}`
    );
    return data.data;
  },

  async restore(id: string) {
    const { data } = await api.post<ApiResponse<Customer>>(
      `/customers/${id}/restore`
    );
    return data.data;
  },
};
