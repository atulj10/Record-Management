import type { Role } from "@/types";

export const ROLES = {
  OWNER: "OWNER",
  ADMIN: "ADMIN",
  EMPLOYEE: "EMPLOYEE",
} as const;

export const ROLE_LIST: readonly Role[] = [ROLES.OWNER, ROLES.ADMIN, ROLES.EMPLOYEE];
