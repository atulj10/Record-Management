import * as React from "react";
import { useNavigate } from "react-router-dom";
import { Pencil, Plus, RefreshCw, Trash2 } from "lucide-react";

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
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { Combobox } from "@/components/forms/Combobox";
import { ConfirmDeleteDialog } from "@/components/dialogs/ConfirmDeleteDialog";
import { useContracts, useDeleteContract } from "@/hooks/useContracts";
import { useCustomers } from "@/hooks/useCustomers";
import { useListControls } from "@/hooks/useListControls";
import { ROUTES, CONTRACT_STATUS_LIST } from "@/constants";
import { formatCurrency, formatDate } from "@/utils/format";
import type { Contract } from "@/types";

export function ContractsPage() {
  const navigate = useNavigate();
  const controls = useListControls({ defaultSortBy: "created_at" });

  const [statusFilter, setStatusFilter] = React.useState("");
  const [customerFilter, setCustomerFilter] = React.useState("");
  const [dateFrom, setDateFrom] = React.useState("");
  const [dateTo, setDateTo] = React.useState("");

  const customersQuery = useCustomers({ page: 1, limit: 100 });

  const contractsQuery = useContracts({
    page: controls.page,
    limit: controls.pageSize,
    search: controls.debouncedSearch || undefined,
    status: statusFilter || undefined,
    customerId: customerFilter || undefined,
    dateFrom: dateFrom || undefined,
    dateTo: dateTo || undefined,
    sortBy: controls.sortBy,
    sortOrder: controls.sortOrder,
  });

  const deleteContract = useDeleteContract();
  const [deleteTarget, setDeleteTarget] = React.useState<Contract | null>(null);

  const customerOptions =
    customersQuery.data?.data.map((customer) => ({
      value: customer.id,
      label: customer.name,
    })) ?? [];

  const columns: DataTableColumn<Contract>[] = [
    {
      key: "contract_number",
      header: "Contract No",
      sortable: true,
      render: (row) => row.contract_number,
    },
    { key: "customer", header: "Customer", render: (row) => row.customer?.name ?? "-" },
    { key: "status", header: "Status", sortable: true, render: (row) => <StatusBadge value={row.status} /> },
    { key: "total", header: "Total", render: (row) => formatCurrency(row?.total) },
    { key: "start_date", header: "Start Date", sortable: true, render: (row) => formatDate(row.start_date) },
    { key: "end_date", header: "End Date", sortable: true, render: (row) => formatDate(row.end_date) },
    {
      key: "actions",
      header: "Actions",
      render: (row) => (
        <div className="flex items-center gap-1" onClick={(event) => event.stopPropagation()}>
          <Button
            variant="ghost"
            size="icon"
            onClick={() => navigate(ROUTES.CONTRACT_EDIT(row.id))}
            aria-label={`Edit ${row.contract_number}`}
          >
            <Pencil className="h-4 w-4" />
          </Button>
          <Button
            variant="ghost"
            size="icon"
            className="text-destructive hover:text-destructive"
            onClick={() => setDeleteTarget(row)}
            aria-label={`Delete ${row.contract_number}`}
          >
            <Trash2 className="h-4 w-4" />
          </Button>
        </div>
      ),
    },
  ];

  return (
    <div className="space-y-6">
      <PageHeader
        title="Contracts"
        description="All contracts in your organization."
        actions={
          <Button onClick={() => navigate(ROUTES.CONTRACT_NEW)}>
            <Plus className="h-4 w-4" />
            Add Contract
          </Button>
        }
      />

      <Toolbar>
        <ToolbarGroup>
          <SearchBar
            value={controls.search}
            onChange={controls.setSearch}
            placeholder="Search contracts..."
            className="w-full sm:w-64"
          />
          <Combobox
            value={customerFilter}
            onValueChange={(value) => {
              setCustomerFilter(value);
              controls.setPage(1);
            }}
            options={customerOptions}
            placeholder="All customers"
            searchPlaceholder="Search customers..."
          />
          <Select value={statusFilter} onValueChange={(value) => { setStatusFilter(value); controls.setPage(1); }}>
            <SelectTrigger className="w-36" aria-label="Filter by status">
              <SelectValue placeholder="All statuses" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="">All statuses</SelectItem>
              {CONTRACT_STATUS_LIST.map((status) => (
                <SelectItem key={status} value={status}>
                  {status}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
          <div className="flex items-center gap-2">
            <div className="space-y-1">
              <Label htmlFor="dateFrom" className="text-xs text-muted-foreground">
                Start date from
              </Label>
              <Input
                id="dateFrom"
                type="date"
                value={dateFrom}
                onChange={(event) => {
                  setDateFrom(event.target.value);
                  controls.setPage(1);
                }}
                className="h-9 w-40"
              />
            </div>
            <div className="space-y-1">
              <Label htmlFor="dateTo" className="text-xs text-muted-foreground">
                Start date to
              </Label>
              <Input
                id="dateTo"
                type="date"
                value={dateTo}
                onChange={(event) => {
                  setDateTo(event.target.value);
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
            onClick={() => contractsQuery.refetch()}
            aria-label="Refresh"
            disabled={contractsQuery.isFetching}
          >
            <RefreshCw className={`h-4 w-4 ${contractsQuery.isFetching ? "animate-spin" : ""}`} />
          </Button>
        </ToolbarGroup>
      </Toolbar>

      {contractsQuery.isError ? (
        <ErrorState
          title="Unable to load contracts."
          error={contractsQuery.error}
          onRetry={() => contractsQuery.refetch()}
        />
      ) : (
        <>
          <DataTable
            columns={columns}
            data={contractsQuery.data?.data ?? []}
            getRowId={(row) => row.id}
            loading={contractsQuery.isLoading}
            emptyTitle="No contracts found."
            emptyDescription="Create your first contract to get started."
            onRowClick={(row) => navigate(ROUTES.CONTRACT_DETAILS(row.id))}
            sortBy={controls.sortBy}
            sortOrder={controls.sortOrder}
            onSortChange={controls.handleSortChange}
          />
          <Pagination
            page={controls.page}
            pageSize={controls.pageSize}
            total={contractsQuery.data?.pagination?.total ?? 0}
            totalPages={contractsQuery.data?.pagination?.totalPages ?? 1}
            onPageChange={controls.setPage}
            onPageSizeChange={controls.setPageSize}
          />
        </>
      )}

      <ConfirmDeleteDialog
        open={Boolean(deleteTarget)}
        onOpenChange={(open) => {
          if (!open) setDeleteTarget(null);
        }}
        title={`Delete contract "${deleteTarget?.contract_number}"?`}
        description="The contract and its items will be soft-deleted."
        loading={deleteContract.isPending}
        onConfirm={async () => {
          if (!deleteTarget) return;
          await deleteContract.mutateAsync(deleteTarget.id);
          setDeleteTarget(null);
        }}
      />
    </div>
  );
}
