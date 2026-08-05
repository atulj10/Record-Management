export interface ApiResponse<T> {
  success: boolean;
  message: string;
  data: T;
  pagination?: Pagination;
}

export interface ApiFailure {
  success: boolean;
  message: string;
  errors?: Record<string, string>;
}

export interface Pagination {
  page: number;
  limit: number;
  total: number;
  totalPages: number;
}

export interface PaginatedData<T> {
  data: T[];
  pagination: Pagination;
}

export type Role = "OWNER" | "ADMIN" | "EMPLOYEE";

export interface Organization {
  id: string;
  name: string;
  abbreviation: string;
  email: string;
  phone: string | null;
  address: string | null;
  created_at: string;
  updated_at: string;
  deleted_at: string | null;
}

export interface User {
  id: string;
  organization_id: string;
  name: string;
  email: string;
  role: Role;
  created_at: string;
  updated_at: string;
  deleted_at: string | null;
}

export interface Customer {
  id: string;
  organization_id: string;
  name: string;
  email: string | null;
  phone: string | null;
  address: string | null;
  created_at: string;
  updated_at: string;
  deleted_at: string | null;
  contracts?: Contract[];
}

export interface CustomerBrief {
  id: string;
  name: string;
  email: string | null;
  phone: string | null;
}

export interface Service {
  id: string;
  organization_id: string;
  name: string;
  description: string | null;
  color: string | null;
  created_at: string;
  updated_at: string;
  deleted_at: string | null;
}

export interface Contract {
  id: string;
  contract_number: string;
  organization_id: string;
  customer_id: string;
  start_date: string;
  end_date: string;
  status: string;
  total: number;
  created_at: string;
  updated_at: string;
  deleted_at: string | null;
  customer?: CustomerBrief;
  items?: ContractItem[];
}

export interface ContractBrief {
  id: string;
  contract_number: string;
  status: string;
}

export interface ContractItem {
  id: string;
  contract_id: string;
  service_id: string;
  item_name: string;
  unit_price: number;
  quantity: number;
  total: number;
  issue_date: string;
  renewal_date: string;
  status: string;
  created_at: string;
  updated_at: string;
  deleted_at: string | null;
  contract?: ContractBrief;
  service?: Service;
}

export interface AuthResponse {
  token: string;
  user: User;
  organization: Organization;
}

export interface LoginPayload {
  email: string;
  password: string;
}

export interface RegisterPayload {
  organizationName: string;
  abbreviation: string;
  ownerName: string;
  email: string;
  password: string;
}

export interface UpdateOrganizationPayload {
  name?: string;
  abbreviation?: string;
  email?: string;
  phone?: string | null;
  address?: string | null;
}

export type SortOrder = "asc" | "desc";
