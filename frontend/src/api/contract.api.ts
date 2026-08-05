import { api } from "./axios";
import type { ApiResponse, Contract, PaginatedData, SortOrder } from "@/types";

export interface ContractItemPayload {
  id?: string;
  serviceId: string;
  itemName: string;
  unitPrice: number;
  quantity: number;
  issueDate: string;
  renewalDate: string;
  status?: string;
}

export interface ContractListParams {
  page?: number;
  limit?: number;
  search?: string;
  status?: string;
  customerId?: string;
  dateFrom?: string;
  dateTo?: string;
  sortBy?: string;
  sortOrder?: SortOrder;
}

export interface CreateContractPayload {
  customerId: string;
  startDate: string;
  endDate: string;
  status: string;
  items: ContractItemPayload[];
}

export interface UpdateContractPayload {
  customerId?: string;
  startDate?: string;
  endDate?: string;
  status?: string;
  items?: ContractItemPayload[];
}

export const contractApi = {
  async list(params: ContractListParams): Promise<PaginatedData<Contract>> {
    const { data } = await api.get<ApiResponse<Contract[]>>("/contracts", {
      params,
    });
    return { data: data.data, pagination: data.pagination! };
  },

  async detail(id: string) {
    const { data } = await api.get<ApiResponse<Contract>>(`/contracts/${id}`);
    return data.data;
  },

  async create(payload: CreateContractPayload) {
    const { data } = await api.post<ApiResponse<Contract>>("/contracts", payload);
    return data.data;
  },

  async update(id: string, payload: UpdateContractPayload) {
    const { data } = await api.put<ApiResponse<Contract>>(
      `/contracts/${id}`,
      payload
    );
    return data.data;
  },

  async delete(id: string) {
    const { data } = await api.delete<ApiResponse<{ id: string }>>(
      `/contracts/${id}`
    );
    return data.data;
  },

  async restore(id: string) {
    const { data } = await api.post<ApiResponse<Contract>>(
      `/contracts/${id}/restore`
    );
    return data.data;
  },
};
