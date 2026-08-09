import * as React from "react";
import { useNavigate, useParams } from "react-router-dom";
import { ArrowLeft, Pencil, Trash2 } from "lucide-react";

import {
  PageHeader,
  DataTable,
  type DataTableColumn,
  ErrorState,
  LoadingSpinner,
  StatusBadge,
} from "@/components/common";
import { SectionCard } from "@/components/widgets/SectionCard";
import { InfoTable } from "@/components/widgets/InfoTable";
import { Button } from "@/components/ui/button";
import { ContractItemDialog, type ContractItemDraft } from "@/components/dialogs/ContractItemDialog";
import { ConfirmDeleteDialog } from "@/components/dialogs/ConfirmDeleteDialog";
import { useContract, useDeleteContract } from "@/hooks/useContracts";
import {
  useUpdateContractItem,
  useDeleteContractItem,
} from "@/hooks/useContractItems";
import { useServices } from "@/hooks/useServices";
import { ROUTES } from "@/constants";
import { formatCurrency, formatDate, toDateInputValue } from "@/utils/format";
import type { ContractItem } from "@/types";

function toDraft(item: ContractItem): ContractItemDraft {
  return {
    id: item.id,
    serviceId: item.service_id,
    itemName: item.item_name,
    unitPrice: item.unit_price,
    quantity: item.quantity,
    issueDate: toDateInputValue(item.issue_date),
    renewalDate: toDateInputValue(item.renewal_date),
    status: item.status,
  };
}

export function ContractDetailsPage() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();

  const contractQuery = useContract(id ?? "");
  const deleteContract = useDeleteContract();
  const updateContractItem = useUpdateContractItem();
  const deleteContractItem = useDeleteContractItem();
  const servicesQuery = useServices({ page: 1, limit: 100 });

  const [itemDialogOpen, setItemDialogOpen] = React.useState(false);
  const [editingItem, setEditingItem] = React.useState<ContractItem | null>(null);
  const [deleteItemTarget, setDeleteItemTarget] = React.useState<ContractItem | null>(null);
  const [deleteContractOpen, setDeleteContractOpen] = React.useState(false);

  const contract = contractQuery.data;

  const isSaving =
    contractQuery.isRefetching ||
    updateContractItem.isPending ||
    deleteContractItem.isPending ||
    deleteContract.isPending;

  const savingLabel = deleteContract.isPending
    ? "Deleting contract..."
    : deleteContractItem.isPending
      ? "Deleting item..."
      : "Saving item...";

  const itemColumns: DataTableColumn<ContractItem>[] = [
    {
      key: "service",
      header: "Service",
      render: (row) => row.service?.name ?? "-",
    },
    { key: "item_name", header: "Item", render: (row) => row.item_name },
    { key: "unit_price", header: "Unit Price", render: (row) => formatCurrency(row.unit_price) },
    { key: "quantity", header: "Quantity", render: (row) => row.quantity },
    { key: "issue_date", header: "Issue Date", render: (row) => formatDate(row.issue_date) },
    { key: "renewal_date", header: "Renewal Date", render: (row) => formatDate(row.renewal_date) },
    { key: "status", header: "Status", render: (row) => <StatusBadge value={row.status} /> },
    { key: "total", header: "Total", render: (row) => formatCurrency(row?.total) },
    {
      key: "actions",
      header: "Actions",
      render: (row) => (
        <div className="flex items-center gap-1">
          <Button
            variant="ghost"
            size="icon"
            onClick={() => {
              setEditingItem(row);
              setItemDialogOpen(true);
            }}
            aria-label={`Edit item ${row.item_name}`}
          >
            <Pencil className="h-4 w-4" />
          </Button>
          <Button
            variant="ghost"
            size="icon"
            className="text-destructive hover:text-destructive"
            onClick={() => setDeleteItemTarget(row)}
            aria-label={`Delete item ${row.item_name}`}
          >
            <Trash2 className="h-4 w-4" />
          </Button>
        </div>
      ),
    },
  ];

  const handleSaveItem = async (draft: ContractItemDraft) => {
    if (!editingItem) return;
    await updateContractItem.mutateAsync({
      id: editingItem.id,
      data: {
        serviceId: draft.serviceId,
        itemName: draft.itemName,
        unitPrice: draft.unitPrice,
        quantity: draft.quantity,
        issueDate: draft.issueDate,
        renewalDate: draft.renewalDate,
        status: draft.status,
      },
    });
    await contractQuery.refetch();
  };

  const handleDeleteContract = async () => {
    if (!id) return;
    await deleteContract.mutateAsync(id);
    navigate(ROUTES.CONTRACTS, { replace: true });
  };

  if (contractQuery.isLoading) {
    return <LoadingSpinner label="Loading contract..." />;
  }

  if (contractQuery.isError || !contract) {
    return (
      <ErrorState
        title="Unable to load contract."
        error={contractQuery.error}
        onRetry={() => contractQuery.refetch()}
      />
    );
  }

  return (
    <div className="space-y-6">
      <PageHeader
        title={contract.contract_number}
        description={`Contract ID ${contract.id}`}
        actions={
          <>
            <Button variant="outline" onClick={() => navigate(ROUTES.CONTRACTS)}>
              <ArrowLeft className="h-4 w-4" />
              Back
            </Button>
            <Button
              variant="outline"
              onClick={() => navigate(ROUTES.CONTRACT_EDIT(contract.id))}
            >
              <Pencil className="h-4 w-4" />
              Edit
            </Button>
            <Button
              variant="outline"
              className="text-destructive hover:text-destructive"
              onClick={() => setDeleteContractOpen(true)}
            >
              <Trash2 className="h-4 w-4" />
              Delete
            </Button>
          </>
        }
      />

      <SectionCard title="Contract Information" description="Contract details.">
        <InfoTable
          rows={[
            { label: "Contract Number", value: contract.contract_number },
            { label: "Customer", value: contract.customer?.name ?? "-" },
            { label: "Status", value: <StatusBadge value={contract.status} /> },
            { label: "Total", value: formatCurrency(contract?.total) },
            { label: "Start Date", value: formatDate(contract.start_date) },
            { label: "End Date", value: formatDate(contract.end_date) },
          ]}
        />
      </SectionCard>

      <SectionCard
        title="Contract Items"
        description={`${contract.items?.length ?? 0} item(s) in this contract.`}
      >
        <DataTable
          columns={itemColumns}
          data={contract.items ?? []}
          getRowId={(row) => row.id}
          loading={servicesQuery.isLoading}
          emptyTitle="No items in this contract."
        />
      </SectionCard>

      <ContractItemDialog
        open={itemDialogOpen}
        onOpenChange={setItemDialogOpen}
        item={editingItem ? toDraft(editingItem) : null}
        services={servicesQuery.data?.data ?? []}
        loadingServices={servicesQuery.isLoading}
        onSave={handleSaveItem}
      />

      <ConfirmDeleteDialog
        open={Boolean(deleteItemTarget)}
        onOpenChange={(open) => {
          if (!open) setDeleteItemTarget(null);
        }}
        title={`Delete item "${deleteItemTarget?.item_name}"?`}
        description="The item will be soft-deleted and the contract total recalculated."
        loading={deleteContractItem.isPending}
        onConfirm={async () => {
          if (!deleteItemTarget || !id) return;
          await deleteContractItem.mutateAsync({
            id: deleteItemTarget.id,
            contractId: id,
          });
          await contractQuery.refetch();
          setDeleteItemTarget(null);
        }}
      />

      <ConfirmDeleteDialog
        open={deleteContractOpen}
        onOpenChange={setDeleteContractOpen}
        title={`Delete contract "${contract.contract_number}"?`}
        description="The contract and all its items will be soft-deleted."
        loading={deleteContract.isPending}
        onConfirm={handleDeleteContract}
      />

      {isSaving ? (
        <div
          className="fixed inset-0 z-[60] flex items-center justify-center bg-background/70 backdrop-blur-sm"
          role="status"
          aria-live="polite"
        >
          <LoadingSpinner label={savingLabel} />
        </div>
      ) : null}
    </div>
  );
}
