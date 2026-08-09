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
} from "@/components/common";
import { Button } from "@/components/ui/button";
import { CustomerDialog } from "@/components/dialogs/CustomerDialog";
import { ConfirmDeleteDialog } from "@/components/dialogs/ConfirmDeleteDialog";
import { useCustomers, useDeleteCustomer } from "@/hooks/useCustomers";
import { useListControls } from "@/hooks/useListControls";
import { useAuth } from "@/context/AuthContext";
import { ROUTES, ROLES } from "@/constants";
import { truncateId } from "@/utils/format";
import type { Customer } from "@/types";

export function CustomersPage() {
  const navigate = useNavigate();
  const { user } = useAuth();
  const canManage = user?.role !== ROLES.EMPLOYEE;

  const controls = useListControls({ defaultSortBy: "created_at" });

  const customersQuery = useCustomers({
    page: controls.page,
    limit: controls.pageSize,
    search: controls.debouncedSearch || undefined,
    sortBy: controls.sortBy,
    sortOrder: controls.sortOrder,
  });

  const deleteCustomer = useDeleteCustomer();

  const [dialogOpen, setDialogOpen] = React.useState(false);
  const [editingCustomer, setEditingCustomer] = React.useState<Customer | undefined>();
  const [deleteTarget, setDeleteTarget] = React.useState<Customer | null>(null);

  const handleEdit = (customer: Customer) => {
    setEditingCustomer(customer);
    setDialogOpen(true);
  };

  const columns: DataTableColumn<Customer>[] = [
    {
      key: "id",
      header: "Customer ID",
      sortable: true,
      render: (row) => truncateId(row.id),
    },
    { key: "name", header: "Name", render: (row) => row.name ?? "-" ,sortable: true },
    { key: "email", header: "Email", render: (row) => row.email ?? "-" },
    { key: "phone", header: "Phone", render: (row) => row.phone ?? "-" },
    ...(canManage
      ? [
          {
            key: "actions",
            header: "Actions",
            render: (row: Customer) => (
              <div className="flex items-center gap-1" onClick={(event) => event.stopPropagation()}>
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={() => handleEdit(row)}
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
        ]
      : []),
  ];

  return (
    <div className="space-y-6">
      <PageHeader
        title="Customers"
        description="All customers in your organization."
        actions={
          canManage ? (
            <Button onClick={() => { setEditingCustomer(undefined); setDialogOpen(true); }}>
              <Plus className="h-4 w-4" />
              Add Customer
            </Button>
          ) : undefined
        }
      />

      <Toolbar>
        <ToolbarGroup>
          <SearchBar
            value={controls.search}
            onChange={controls.setSearch}
            placeholder="Search customers..."
            className="w-full sm:w-72"
          />
        </ToolbarGroup>
        <ToolbarGroup>
          <Button
            variant="outline"
            size="icon"
            onClick={() => customersQuery.refetch()}
            aria-label="Refresh"
            disabled={customersQuery.isFetching}
          >
            <RefreshCw className={`h-4 w-4 ${customersQuery.isFetching ? "animate-spin" : ""}`} />
          </Button>
        </ToolbarGroup>
      </Toolbar>

      {customersQuery.isError ? (
        <ErrorState
          title="Unable to load customers."
          error={customersQuery.error}
          onRetry={() => customersQuery.refetch()}
        />
      ) : (
        <>
          <DataTable
            columns={columns}
            data={customersQuery.data?.data ?? []}
            getRowId={(row) => row.id}
            loading={customersQuery.isLoading}
            emptyTitle="No customers found."
            emptyDescription="Add your first customer to get started."
            onRowClick={(row) => navigate(ROUTES.CUSTOMER_DETAILS(row.id))}
            sortBy={controls.sortBy}
            sortOrder={controls.sortOrder}
            onSortChange={controls.handleSortChange}
          />
          <Pagination
            page={controls.page}
            pageSize={controls.pageSize}
            total={customersQuery.data?.pagination?.total ?? 0}
            totalPages={customersQuery.data?.pagination?.totalPages ?? 1}
            onPageChange={controls.setPage}
            onPageSizeChange={controls.setPageSize}
          />
        </>
      )}

      <CustomerDialog
        open={dialogOpen}
        onOpenChange={setDialogOpen}
        customer={editingCustomer}
      />

      <ConfirmDeleteDialog
        open={Boolean(deleteTarget)}
        onOpenChange={(open) => { if (!open) setDeleteTarget(null); }}
        title={`Delete customer "${deleteTarget?.name}"?`}
        description="The customer will be soft-deleted and hidden from lists. This can be reversed by an owner or admin."
        loading={deleteCustomer.isPending}
        onConfirm={async () => {
          if (!deleteTarget) return;
          await deleteCustomer.mutateAsync(deleteTarget.id);
          setDeleteTarget(null);
        }}
      />
    </div>
  );
}
