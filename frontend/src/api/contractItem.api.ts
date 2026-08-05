import { api } from "./axios";
import type { ApiResponse, ContractItem, PaginatedData, SortOrder } from "@/types";

export interface ContractItemListParams {
  page?: number;
  limit?: number;
  search?: string;
  status?: string;
  contractId?: string;
  renewalBefore?: string;
  renewalAfter?: string;
  issueBefore?: string;
  issueAfter?: string;
  sortBy?: string;
  sortOrder?: SortOrder;
}

export interface CreateContractItemPayload {
  contractId: string;
  serviceId: string;
  itemName: string;
  unitPrice: number;
  quantity: number;
  issueDate: string;
  renewalDate: string;
  status?: string;
}

export interface UpdateContractItemPayload {
  serviceId?: string;
  itemName?: string;
  unitPrice?: number;
  quantity?: number;
  issueDate?: string;
  renewalDate?: string;
  status?: string;
}

export const contractItemApi = {
  async list(
    params: ContractItemListParams
  ): Promise<PaginatedData<ContractItem>> {
    const { data } = await api.get<ApiResponse<ContractItem[]>>(
      "/contract-items",
      { params }
    );
    return { data: data.data, pagination: data.pagination! };
  },

  async detail(id: string) {
    const { data } = await api.get<ApiResponse<ContractItem>>(
      `/contract-items/${id}`
    );
    return data.data;
  },

  async create(payload: CreateContractItemPayload) {
    const { data } = await api.post<ApiResponse<ContractItem>>(
      "/contract-items",
      payload
    );
    return data.data;
  },

  async update(id: string, payload: UpdateContractItemPayload) {
    const { data } = await api.put<ApiResponse<ContractItem>>(
      `/contract-items/${id}`,
      payload
    );
    return data.data;
  },

  async delete(id: string) {
    const { data } = await api.delete<ApiResponse<{ id: string }>>(
      `/contract-items/${id}`
    );
    return data.data;
  },

  async restore(id: string) {
    const { data } = await api.post<ApiResponse<ContractItem>>(
      `/contract-items/${id}/restore`
    );
    return data.data;
  },
};
