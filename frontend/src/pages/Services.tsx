import * as React from "react";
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
} from "@/components/common";
import { Button } from "@/components/ui/button";
import { ServiceDialog } from "@/components/dialogs/ServiceDialog";
import { ConfirmDeleteDialog } from "@/components/dialogs/ConfirmDeleteDialog";
import { useServices, useDeleteService } from "@/hooks/useServices";
import { useListControls } from "@/hooks/useListControls";
import type { Service } from "@/types";

export function ServicesPage() {
  const controls = useListControls({ defaultSortBy: "created_at" });

  const servicesQuery = useServices({
    page: controls.page,
    limit: controls.pageSize,
    search: controls.debouncedSearch || undefined,
    sortBy: controls.sortBy,
    sortOrder: controls.sortOrder,
  });

  const deleteService = useDeleteService();

  const [dialogOpen, setDialogOpen] = React.useState(false);
  const [editingService, setEditingService] = React.useState<Service | undefined>();
  const [deleteTarget, setDeleteTarget] = React.useState<Service | null>(null);

  const columns: DataTableColumn<Service>[] = [
    {
      key: "name",
      header: "Service Name",
      sortable: true,
      render: (row) => (
        <span className="inline-flex items-center gap-2 font-medium">
          {row.color ? (
            <span
              className="inline-block h-3 w-3 rounded-full"
              style={{ backgroundColor: row.color }}
              aria-hidden
            />
          ) : null}
          {row.name}
        </span>
      ),
    },
    { key: "description", header: "Description", render: (row) => row.description ?? "-" },
    { key: "color", header: "Color", render: (row) => row.color ?? "-" },
    {
      key: "actions",
      header: "Actions",
      render: (row) => (
        <div className="flex items-center gap-1">
          <Button
            variant="ghost"
            size="icon"
            onClick={() => {
              setEditingService(row);
              setDialogOpen(true);
            }}
            aria-label={`Edit ${row.name}`}
          >
            <Pencil className="h-4 w-4" />
          </Button>
          <Button
            variant="ghost"
            size="icon"
            className="text-destructive hover:text-destructive"
            onClick={() => setDeleteTarget(row)}
            aria-label={`Delete ${row.name}`}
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
        title="Services"
        description="Services offered by your organization."
        actions={
          <Button
            onClick={() => {
              setEditingService(undefined);
              setDialogOpen(true);
            }}
          >
            <Plus className="h-4 w-4" />
            Add Service
          </Button>
        }
      />

      <Toolbar>
        <ToolbarGroup>
          <SearchBar
            value={controls.search}
            onChange={controls.setSearch}
            placeholder="Search services..."
            className="w-full sm:w-72"
          />
        </ToolbarGroup>
        <ToolbarGroup>
          <Button
            variant="outline"
            size="icon"
            onClick={() => servicesQuery.refetch()}
            aria-label="Refresh"
            disabled={servicesQuery.isFetching}
          >
            <RefreshCw className={`h-4 w-4 ${servicesQuery.isFetching ? "animate-spin" : ""}`} />
          </Button>
        </ToolbarGroup>
      </Toolbar>

      {servicesQuery.isError ? (
        <ErrorState
          title="Unable to load services."
          error={servicesQuery.error}
          onRetry={() => servicesQuery.refetch()}
        />
      ) : (
        <>
          <DataTable
            columns={columns}
            data={servicesQuery.data?.data ?? []}
            getRowId={(row) => row.id}
            loading={servicesQuery.isLoading}
            emptyTitle="No services found."
            emptyDescription="Add your first service to get started."
            sortBy={controls.sortBy}
            sortOrder={controls.sortOrder}
            onSortChange={controls.handleSortChange}
          />
          <Pagination
            page={controls.page}
            pageSize={controls.pageSize}
            total={servicesQuery.data?.pagination?.total ?? 0}
            totalPages={servicesQuery.data?.pagination?.totalPages ?? 1}
            onPageChange={controls.setPage}
            onPageSizeChange={controls.setPageSize}
          />
        </>
      )}

      <ServiceDialog
        open={dialogOpen}
        onOpenChange={setDialogOpen}
        service={editingService}
      />

      <ConfirmDeleteDialog
        open={Boolean(deleteTarget)}
        onOpenChange={(open) => {
          if (!open) setDeleteTarget(null);
        }}
        title={`Delete service "${deleteTarget?.name}"?`}
        description="The service will be soft-deleted and hidden from lists."
        loading={deleteService.isPending}
        onConfirm={async () => {
          if (!deleteTarget) return;
          await deleteService.mutateAsync(deleteTarget.id);
          setDeleteTarget(null);
        }}
      />
    </div>
  );
}
