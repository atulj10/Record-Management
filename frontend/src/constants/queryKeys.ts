export const queryKeys = {
  auth: {
    me: ["auth", "me"] as const,
  },
  organization: {
    all: ["organization"] as const,
    stats: ["organization", "stats"] as const,
  },
  users: {
    all: ["users"] as const,
    list: (params: unknown) => ["users", "list", params] as const,
    detail: (id: string) => ["users", "detail", id] as const,
  },
  customers: {
    all: ["customers"] as const,
    list: (params: unknown) => ["customers", "list", params] as const,
    detail: (id: string) => ["customers", "detail", id] as const,
  },
  services: {
    all: ["services"] as const,
    list: (params: unknown) => ["services", "list", params] as const,
    detail: (id: string) => ["services", "detail", id] as const,
  },
  contracts: {
    all: ["contracts"] as const,
    list: (params: unknown) => ["contracts", "list", params] as const,
    detail: (id: string) => ["contracts", "detail", id] as const,
  },
  contractItems: {
    all: ["contract-items"] as const,
    list: (params: unknown) => ["contract-items", "list", params] as const,
    detail: (id: string) => ["contract-items", "detail", id] as const,
  },
} as const;
