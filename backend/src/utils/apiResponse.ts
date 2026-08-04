import type { Pagination } from "./pagination";

export interface ApiSuccess<T> {
  success: true;
  message: string;
  data: T;
  pagination?: Pagination;
}

export interface ApiFailure {
  success: false;
  message: string;
  errors?: Record<string, string>;
}

export const successResponse = <T>(
  message: string,
  data: T,
  pagination?: Pagination
): ApiSuccess<T> => ({
  success: true,
  message,
  data,
  ...(pagination ? { pagination } : {}),
});

export const errorResponse = (
  message: string,
  errors?: Record<string, string>
): ApiFailure => ({
  success: false,
  message,
  ...(errors ? { errors } : {}),
});
