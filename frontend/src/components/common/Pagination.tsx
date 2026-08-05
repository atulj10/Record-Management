import * as React from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

interface PaginationProps {
  page: number;
  pageSize: number;
  total: number;
  totalPages: number;
  onPageChange: (page: number) => void;
  onPageSizeChange?: (pageSize: number) => void;
  pageSizeOptions?: number[];
}

export function Pagination({
  page,
  pageSize,
  total,
  totalPages,
  onPageChange,
  onPageSizeChange,
  pageSizeOptions = [10, 25, 50, 100],
}: PaginationProps) {
  const [jumpValue, setJumpValue] = React.useState("");

  if (total === 0) {
    return (
      <div className="flex items-center justify-end text-sm text-muted-foreground">
        No records
      </div>
    );
  }

  const handleJump = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const target = Number.parseInt(jumpValue, 10);
    if (Number.isNaN(target)) return;
    const clamped = Math.min(Math.max(target, 1), totalPages);
    onPageChange(clamped);
    setJumpValue("");
  };

  return (
    <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
      <div className="flex items-center gap-2 text-sm text-muted-foreground">
        {onPageSizeChange ? (
          <>
            <span>Rows per page</span>
            <select
              value={pageSize}
              onChange={(event) => {
                onPageSizeChange(Number.parseInt(event.target.value, 10));
              }}
              className="h-8 rounded-md border border-input bg-background px-2 text-sm"
              aria-label="Rows per page"
            >
              {pageSizeOptions.map((option) => (
                <option key={option} value={option}>
                  {option}
                </option>
              ))}
            </select>
          </>
        ) : null}
        <span>
          {total} record{total === 1 ? "" : "s"}
        </span>
      </div>

      <div className="flex flex-wrap items-center gap-2">
        <Button
          variant="outline"
          size="sm"
          disabled={page <= 1}
          onClick={() => onPageChange(page - 1)}
        >
          <ChevronLeft className="h-4 w-4" />
          Previous
        </Button>
        <span className="text-sm text-muted-foreground">
          Page {page} of {totalPages}
        </span>
        <Button
          variant="outline"
          size="sm"
          disabled={page >= totalPages}
          onClick={() => onPageChange(page + 1)}
        >
          Next
          <ChevronRight className="h-4 w-4" />
        </Button>
        {totalPages > 1 ? (
          <form onSubmit={handleJump} className="flex items-center gap-1">
            <Input
              type="number"
              min={1}
              max={totalPages}
              value={jumpValue}
              onChange={(event) => setJumpValue(event.target.value)}
              className="h-8 w-16"
              placeholder="Page"
              aria-label="Jump to page"
            />
          </form>
        ) : null}
      </div>
    </div>
  );
}
