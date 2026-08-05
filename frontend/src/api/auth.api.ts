import { api } from "./axios";
import type {
  ApiResponse,
  AuthResponse,
  LoginPayload,
  RegisterPayload,
  User,
  Organization,
} from "@/types";

export interface MeResponse {
  user: User;
  organization: Organization;
}

export const authApi = {
  async login(payload: LoginPayload) {
    const { data } = await api.post<ApiResponse<AuthResponse>>(
      "/auth/login",
      payload
    );
    return data.data;
  },

  async register(payload: RegisterPayload) {
    const { data } = await api.post<ApiResponse<AuthResponse>>(
      "/auth/register",
      payload
    );
    return data.data;
  },

  async me() {
    const { data } = await api.get<ApiResponse<MeResponse>>("/auth/me");
    return data.data;
  },
};
