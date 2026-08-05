import { api } from "./axios";
import type { ApiResponse, PaginatedData, Role, SortOrder, User } from "@/types";

export interface UserListParams {
  page?: number;
  limit?: number;
  search?: string;
  role?: Role | "";
  sortBy?: string;
  sortOrder?: SortOrder;
}

export interface CreateUserPayload {
  name: string;
  email: string;
  password: string;
  role: Role;
}

export interface UpdateUserPayload {
  name?: string;
  email?: string;
  password?: string;
  role?: Role;
}

export const userApi = {
  async list(params: UserListParams): Promise<PaginatedData<User>> {
    const { data } = await api.get<ApiResponse<User[]>>("/users", {
      params,
    });
    return { data: data.data, pagination: data.pagination! };
  },

  async detail(id: string) {
    const { data } = await api.get<ApiResponse<User>>(`/users/${id}`);
    return data.data;
  },

  async create(payload: CreateUserPayload) {
    const { data } = await api.post<ApiResponse<User>>("/users", payload);
    return data.data;
  },

  async update(id: string, payload: UpdateUserPayload) {
    const { data } = await api.put<ApiResponse<User>>(`/users/${id}`, payload);
    return data.data;
  },

  async delete(id: string) {
    const { data } = await api.delete<ApiResponse<{ id: string }>>(`/users/${id}`);
    return data.data;
  },

  async restore(id: string) {
    const { data } = await api.post<ApiResponse<User>>(`/users/${id}/restore`);
    return data.data;
  },
};
