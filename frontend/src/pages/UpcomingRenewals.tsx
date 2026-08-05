import * as React from "react";
import { useNavigate } from "react-router-dom";
import { RefreshCw } from "lucide-react";

import {
  PageHeader,
  Toolbar,
  ToolbarGroup,
  SearchBar,
  Pagination,
  DataTable,
  type DataTableColumn,
  ErrorState,
  StatusBadge,
} from "@/components/common";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useContractItems } from "@/hooks/useContractItems";
import { useListControls } from "@/hooks/useListControls";
import { ROUTES, CONTRACT_ITEM_STATUS_LIST } from "@/constants";
import { calculateDaysRemaining, formatDate } from "@/utils/format";
import type { ContractItem } from "@/types";

function getToday() {
  const today = new Date();
  const month = String(today.getMonth() + 1).padStart(2, "0");
  const day = String(today.getDate()).padStart(2, "0");
  return `${today.getFullYear()}-${month}-${day}`;
}

function DaysRemainingCell({ date }: { date: string }) {
  const days = calculateDaysRemaining(date);
  if (days < 0) {
    return <Badge variant="destructive">Expired</Badge>;
  }
  if (days === 0) {
    return <Badge variant="warning">Today</Badge>;
  }
  if (days <= 30) {
    return <Badge variant="warning">{days} Days</Badge>;
  }
  return <span className="text-sm">{days} Days</span>;
}

export function UpcomingRenewalsPage() {
  const navigate = useNavigate();
  const controls = useListControls({ defaultSortBy: "renewal_date", defaultSortOrder: "asc" });

  const [renewalAfter, setRenewalAfter] = React.useState(getToday());
  const [renewalBefore, setRenewalBefore] = React.useState("");
  const [statusFilter, setStatusFilter] = React.useState("");

  const renewalsQuery = useContractItems({
    page: controls.page,
    limit: controls.pageSize,
    search: controls.debouncedSearch || undefined,
    status: statusFilter || undefined,
    renewalAfter: renewalAfter || undefined,
    renewalBefore: renewalBefore || undefined,
    sortBy: controls.sortBy,
    sortOrder: controls.sortOrder,
  });

  const columns: DataTableColumn<ContractItem>[] = [
    {
      key: "contract",
      header: "Contract",
      sortable: true,
      render: (row) => row.contract?.contract_number ?? "-",
    },
    { key: "service", header: "Service", render: (row) => row.service?.name ?? "-" },
    { key: "item_name", header: "Item Name", render: (row) => row.item_name },
    {
      key: "renewal_date",
      header: "Renewal Date",
      sortable: true,
      render: (row) => formatDate(row.renewal_date),
    },
    { key: "status", header: "Status", render: (row) => <StatusBadge value={row.status} /> },
    {
      key: "days_remaining",
      header: "Days Remaining",
      render: (row) => <DaysRemainingCell date={row.renewal_date} />,
    },
  ];

  return (
    <div className="space-y-6">
      <PageHeader
        title="Upcoming Renewals"
        description="Contract items approaching their renewal date."
      />

      <Toolbar>
        <ToolbarGroup>
          <SearchBar
            value={controls.search}
            onChange={controls.setSearch}
            placeholder="Search items..."
            className="w-full sm:w-64"
          />
          <Select value={statusFilter} onValueChange={(value) => { setStatusFilter(value); controls.setPage(1); }}>
            <SelectTrigger className="w-36" aria-label="Filter by status">
              <SelectValue placeholder="All statuses" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="">All statuses</SelectItem>
              {CONTRACT_ITEM_STATUS_LIST.map((status) => (
                <SelectItem key={status} value={status}>
                  {status}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
          <div className="flex items-center gap-2">
            <div className="space-y-1">
              <Label htmlFor="renewalAfter" className="text-xs text-muted-foreground">
                Renewal from
              </Label>
              <Input
                id="renewalAfter"
                type="date"
                value={renewalAfter}
                onChange={(event) => {
                  setRenewalAfter(event.target.value);
                  controls.setPage(1);
                }}
                className="h-9 w-40"
              />
            </div>
            <div className="space-y-1">
              <Label htmlFor="renewalBefore" className="text-xs text-muted-foreground">
                Renewal to
              </Label>
              <Input
                id="renewalBefore"
                type="date"
                value={renewalBefore}
                onChange={(event) => {
                  setRenewalBefore(event.target.value);
                  controls.setPage(1);
                }}
                className="h-9 w-40"
              />
            </div>
          </div>
        </ToolbarGroup>
        <ToolbarGroup>
          <Button
            variant="outline"
            size="icon"
            onClick={() => renewalsQuery.refetch()}
            aria-label="Refresh"
            disabled={renewalsQuery.isFetching}
          >
            <RefreshCw className={`h-4 w-4 ${renewalsQuery.isFetching ? "animate-spin" : ""}`} />
          </Button>
        </ToolbarGroup>
      </Toolbar>

      {renewalsQuery.isError ? (
        <ErrorState
          title="Unable to load renewals."
          error={renewalsQuery.error}
          onRetry={() => renewalsQuery.refetch()}
        />
      ) : (
        <>
          <DataTable
            columns={columns}
            data={renewalsQuery.data?.data ?? []}
            getRowId={(row) => row.id}
            loading={renewalsQuery.isLoading}
            emptyTitle="No renewals found."
            emptyDescription="Items with a renewal date in the selected range will appear here."
            onRowClick={(row) => navigate(ROUTES.CONTRACT_DETAILS(row.contract_id))}
            sortBy={controls.sortBy}
            sortOrder={controls.sortOrder}
            onSortChange={controls.handleSortChange}
          />
          <Pagination
            page={controls.page}
            pageSize={controls.pageSize}
            total={renewalsQuery.data?.pagination?.total ?? 0}
            totalPages={renewalsQuery.data?.pagination?.totalPages ?? 1}
            onPageChange={controls.setPage}
            onPageSizeChange={controls.setPageSize}
          />
        </>
      )}
    </div>
  );
}
