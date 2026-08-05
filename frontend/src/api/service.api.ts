import { api } from "./axios";
import type { ApiResponse, PaginatedData, Service, SortOrder } from "@/types";

export interface ServiceListParams {
  page?: number;
  limit?: number;
  search?: string;
  sortBy?: string;
  sortOrder?: SortOrder;
}

export interface CreateServicePayload {
  name: string;
  description?: string;
  color?: string;
}

export interface UpdateServicePayload {
  name?: string;
  description?: string | null;
  color?: string | null;
}

export const serviceApi = {
  async list(params: ServiceListParams): Promise<PaginatedData<Service>> {
    const { data } = await api.get<ApiResponse<Service[]>>("/services", {
      params,
    });
    return { data: data.data, pagination: data.pagination! };
  },

  async detail(id: string) {
    const { data } = await api.get<ApiResponse<Service>>(`/services/${id}`);
    return data.data;
  },

  async create(payload: CreateServicePayload) {
    const { data } = await api.post<ApiResponse<Service>>("/services", payload);
    return data.data;
  },

  async update(id: string, payload: UpdateServicePayload) {
    const { data } = await api.put<ApiResponse<Service>>(
      `/services/${id}`,
      payload
    );
    return data.data;
  },

  async delete(id: string) {
    const { data } = await api.delete<ApiResponse<{ id: string }>>(
      `/services/${id}`
    );
    return data.data;
  },

  async restore(id: string) {
    const { data } = await api.post<ApiResponse<Service>>(
      `/services/${id}/restore`
    );
    return data.data;
  },
};
