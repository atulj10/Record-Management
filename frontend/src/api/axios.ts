import axios from "axios";

export const ACCESS_TOKEN_KEY = "access_token";

const API_BASE_URL = import.meta.env.VITE_API_URL || "/api";

export const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    "Content-Type": "application/json",
  },
});

api.defaults.headers.common["Cache-Control"] = "no-store";

api.interceptors.request.use((config) => {
  const token = localStorage.getItem(ACCESS_TOKEN_KEY);
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

api.interceptors.response.use(
  (response) => response,
  (error: unknown) => {
    const axiosError = error as {
      response?: { status?: number; data?: { message?: string } };
      message?: string;
    };
    const status = axiosError.response?.status;

    if (status === 401) {
      const isAuthPage =
        window.location.pathname === "/login" ||
        window.location.pathname === "/register";
      if (!isAuthPage) {
        localStorage.removeItem(ACCESS_TOKEN_KEY);
        window.location.href = "/login";
      }
    }

    return Promise.reject(error);
  }
);

export function getErrorMessage(
  error: unknown,
  fallback = "Something went wrong."
): string {
  const axiosError = error as {
    response?: { data?: { message?: string } };
    message?: string;
  };
  const message = axiosError.response?.data?.message || axiosError.message;
  return message || fallback;
}
