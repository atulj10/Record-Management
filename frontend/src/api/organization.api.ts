import { api } from "./axios";
import type {
  ApiResponse,
  Organization,
  UpdateOrganizationPayload,
} from "@/types";

export const organizationApi = {
  async get() {
    const { data } = await api.get<ApiResponse<Organization>>("/organization");
    return data.data;
  },

  async update(payload: UpdateOrganizationPayload) {
    const { data } = await api.put<ApiResponse<Organization>>(
      "/organization",
      payload
    );
    return data.data;
  },

  async delete() {
    const { data } = await api.delete<ApiResponse<{ id: string }>>(
      "/organization"
    );
    return data.data;
  },
};
