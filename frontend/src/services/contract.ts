import api from "./api";
import type { Contract, ApiResponse } from "@/types";

export interface CreateContractPayload {
  customerId: string;
  contractNumber: string;
  startDate: string;
  endDate: string;
  subtotal: number;
  gstPercentage: number;
  gstAmount: number;
  grandTotal: number;
  notes?: string;
  items: {
    machineName: string;
    procedure: string;
    quantity: number;
    unitPrice: number;
  }[];
}

export const contractService = {
  async getAll() {
    const { data } = await api.get<ApiResponse<Contract[]>>("/contracts");
    return data;
  },

  async getById(id: string) {
    const { data } = await api.get<ApiResponse<Contract>>(`/contracts/${id}`);
    return data;
  },

  async create(contract: CreateContractPayload) {
    const { data } = await api.post<ApiResponse<Contract>>("/contracts", contract);
    return data;
  },

  async update(id: string, contract: Partial<CreateContractPayload>) {
    const { data } = await api.put<ApiResponse<Contract>>(`/contracts/${id}`, contract);
    return data;
  },

  async delete(id: string) {
    const { data } = await api.delete<ApiResponse<null>>(`/contracts/${id}`);
    return data;
  },
};