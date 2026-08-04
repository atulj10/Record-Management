export interface SortParams {
  sortBy: string;
  sortOrder: "asc" | "desc";
}

export const getSortParams = (
  sortBy: string | undefined,
  sortOrder: string | undefined,
  allowed: readonly string[]
): SortParams => ({
  sortBy: sortBy && allowed.includes(sortBy) ? sortBy : "created_at",
  sortOrder: sortOrder === "asc" ? "asc" : "desc",
});
