import api from "./api";
import type { Customer, ApiResponse } from "@/types";

export const customerService = {
  async getAll() {
    const { data } = await api.get<ApiResponse<Customer[]>>("/customers");
    return data;
  },

  async getById(id: string) {
    const { data } = await api.get<ApiResponse<Customer>>(`/customers/${id}`);
    return data;
  },

  async create(customer: { name: string; phone?: string; email?: string; address?: string; notes?: string }) {
    const { data } = await api.post<ApiResponse<Customer>>("/customers", customer);
    return data;
  },

  async update(id: string, customer: Partial<Customer>) {
    const { data } = await api.put<ApiResponse<Customer>>(`/customers/${id}`, customer);
    return data;
  },

  async delete(id: string) {
    const { data } = await api.delete<ApiResponse<null>>(`/customers/${id}`);
    return data;
  },
};