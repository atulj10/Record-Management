import * as React from "react";
import { useNavigate, useParams } from "react-router-dom";
import { ArrowLeft, Pencil, Plus, Trash2 } from "lucide-react";

import {
  PageHeader,
  Toolbar,
  ToolbarGroup,
  SearchBar,
  Pagination,
  DataTable,
  type DataTableColumn,
  ErrorState,
  LoadingSpinner,
  StatusBadge,
} from "@/components/common";
import { SectionCard } from "@/components/widgets/SectionCard";
import { InfoTable } from "@/components/widgets/InfoTable";
import { Button } from "@/components/ui/button";
import { CustomerDialog } from "@/components/dialogs/CustomerDialog";
import { ConfirmDeleteDialog } from "@/components/dialogs/ConfirmDeleteDialog";
import {
  useCustomer,
  useDeleteCustomer,
} from "@/hooks/useCustomers";
import { useContracts } from "@/hooks/useContracts";
import { useListControls } from "@/hooks/useListControls";
import { useAuth } from "@/context/AuthContext";
import { ROUTES, ROLES } from "@/constants";
import { formatCurrency, formatDate } from "@/utils/format";
import type { Contract } from "@/types";

export function CustomerDetailsPage() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { user } = useAuth();
  const canManage = user?.role !== ROLES.EMPLOYEE;

  const customerQuery = useCustomer(id ?? "");
  const controls = useListControls();

  const contractsQuery = useContracts({
    customerId: id,
    page: controls.page,
    limit: controls.pageSize,
    search: controls.debouncedSearch || undefined,
    sortBy: controls.sortBy,
    sortOrder: controls.sortOrder,
  });

  const deleteCustomer = useDeleteCustomer();

  const [editOpen, setEditOpen] = React.useState(false);
  const [deleteOpen, setDeleteOpen] = React.useState(false);

  const customer = customerQuery.data;

  const columns: DataTableColumn<Contract>[] = [
    {
      key: "contract_number",
      header: "Contract Number",
      sortable: true,
      render: (row) => row.contract_number,
    },
    { key: "status", header: "Status", sortable: true, render: (row) => <StatusBadge value={row.status} /> },
    { key: "total", header: "Total", render: (row) => formatCurrency(row?.total) },
    { key: "start_date", header: "Start Date", sortable: true, render: (row) => formatDate(row.start_date) },
    { key: "end_date", header: "End Date", sortable: true, render: (row) => formatDate(row.end_date) },
  ];

  const handleDelete = async () => {
    if (!id) return;
    await deleteCustomer.mutateAsync(id);
    navigate(ROUTES.CUSTOMERS, { replace: true });
  };

  if (customerQuery.isLoading) {
    return <LoadingSpinner label="Loading customer..." />;
  }

  if (customerQuery.isError || !customer) {
    return (
      <ErrorState
        title="Unable to load customer."
        error={customerQuery.error}
        onRetry={() => customerQuery.refetch()}
      />
    );
  }

  return (
    <div className="space-y-6">
      <PageHeader
        title={customer.name}
        description={`Customer ID ${customer.id}`}
        actions={
          <>
            <Button variant="outline" onClick={() => navigate(ROUTES.CUSTOMERS)}>
              <ArrowLeft className="h-4 w-4" />
              Back
            </Button>
            {canManage ? (
              <>
                <Button variant="outline" onClick={() => setEditOpen(true)}>
                  <Pencil className="h-4 w-4" />
                  Edit
                </Button>
                <Button
                  variant="outline"
                  className="text-destructive hover:text-destructive"
                  onClick={() => setDeleteOpen(true)}
                >
                  <Trash2 className="h-4 w-4" />
                  Delete
                </Button>
              </>
            ) : null}
            <Button onClick={() => navigate(`${ROUTES.CONTRACT_NEW}?customerId=${id}`)}>
              <Plus className="h-4 w-4" />
              Add Contract
            </Button>
          </>
        }
      />

      <SectionCard title="Customer Information" description="Contact details.">
        <InfoTable
          rows={[
            { label: "Name", value: customer.name },
            { label: "Email", value: customer.email },
            { label: "Phone", value: customer.phone },
            { label: "Address", value: customer.address },
            {
              label: "Number of Contracts",
              value: customer.contracts?.length ?? contractsQuery.data?.pagination?.total ?? 0,
            },
          ]}
        />
      </SectionCard>

      <SectionCard
        title="Contracts"
        description={`All contracts for ${customer.name}.`}
      >
        <div className="space-y-4">
          <Toolbar>
            <ToolbarGroup>
              <SearchBar
                value={controls.search}
                onChange={controls.setSearch}
                placeholder="Search contracts..."
                className="w-full sm:w-72"
              />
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
                emptyDescription="Create a contract for this customer to get started."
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
        </div>
      </SectionCard>

      <CustomerDialog
        open={editOpen}
        onOpenChange={setEditOpen}
        customer={customer}
      />

      <ConfirmDeleteDialog
        open={deleteOpen}
        onOpenChange={setDeleteOpen}
        title={`Delete customer "${customer.name}"?`}
        description="The customer will be soft-deleted and hidden from lists."
        loading={deleteCustomer.isPending}
        onConfirm={handleDelete}
      />
    </div>
  );
}
