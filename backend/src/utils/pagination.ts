export interface Pagination {
  page: number;
  limit: number;
  total: number;
  totalPages: number;
}

export interface PaginationParams {
  page?: number;
  limit?: number;
}

export interface PaginationConfig {
  page: number;
  limit: number;
  skip: number;
  take: number;
}

const MAX_LIMIT = 100;

export const getPaginationParams = (
  page?: number,
  limit?: number
): PaginationConfig => {
  const currentPage = Math.max(1, Number.isFinite(page) ? (page as number) : 1);
  const currentLimit = Math.min(
    MAX_LIMIT,
    Math.max(1, Number.isFinite(limit) ? (limit as number) : 10)
  );
  return {
    page: currentPage,
    limit: currentLimit,
    skip: (currentPage - 1) * currentLimit,
    take: currentLimit,
  };
};

export const buildPagination = (
  total: number,
  page: number,
  limit: number
): Pagination => ({
  page,
  limit,
  total,
  totalPages: total === 0 ? 0 : Math.ceil(total / limit),
});
