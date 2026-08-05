import * as React from "react";

import { useDebounce } from "./useDebounce";
import type { SortOrder } from "@/types";

interface UseListControlsOptions {
  initialPageSize?: number;
  defaultSortBy?: string;
  defaultSortOrder?: SortOrder;
}

export function useListControls({
  initialPageSize = 10,
  defaultSortBy,
  defaultSortOrder = "desc",
}: UseListControlsOptions = {}) {
  const [page, setPage] = React.useState(1);
  const [pageSize, setPageSize] = React.useState(initialPageSize);
  const [search, setSearch] = React.useState("");
  const [sortBy, setSortBy] = React.useState<string | undefined>(defaultSortBy);
  const [sortOrder, setSortOrder] = React.useState<SortOrder>(defaultSortOrder);

  const debouncedSearch = useDebounce(search, 300);

  const handleSearchChange = (value: string) => {
    setSearch(value);
    setPage(1);
  };

  const handlePageSizeChange = (size: number) => {
    setPageSize(size);
    setPage(1);
  };

  const handleSortChange = (nextSortBy: string, nextSortOrder: SortOrder) => {
    setSortBy(nextSortBy);
    setSortOrder(nextSortOrder);
    setPage(1);
  };

  const reset = () => {
    setPage(1);
    setSearch("");
    setSortBy(defaultSortBy);
    setSortOrder(defaultSortOrder);
  };

  return {
    page,
    pageSize,
    search,
    debouncedSearch,
    sortBy,
    sortOrder,
    setPage,
    setPageSize: handlePageSizeChange,
    setSearch: handleSearchChange,
    handleSortChange,
    reset,
  };
}
