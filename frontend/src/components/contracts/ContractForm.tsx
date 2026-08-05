import * as React from "react";
import { useNavigate } from "react-router-dom";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Pencil, Plus, Save, Trash2 } from "lucide-react";

import {
  PageHeader,
  DataTable,
  type DataTableColumn,
  ErrorState,
  LoadingSpinner,
  StatusBadge,
} from "@/components/common";
import { SectionCard } from "@/components/widgets/SectionCard";
import { Button } from "@/components/ui/button";
import { ComboboxField } from "@/components/forms/ComboboxField";
import { DateField } from "@/components/forms/DateField";
import { SelectField } from "@/components/forms/SelectField";
import { ContractItemDialog, type ContractItemDraft } from "@/components/dialogs/ContractItemDialog";
import { useCreateContract, useUpdateContract, useContract } from "@/hooks/useContracts";
import { useCustomers } from "@/hooks/useCustomers";
import { useServices } from "@/hooks/useServices";
import { ROUTES, CONTRACT_STATUS, CONTRACT_STATUS_LIST } from "@/constants";
import { formatCurrency, formatDate, toDateInputValue } from "@/utils/format";
import type { ContractItem } from "@/types";

const contractSchema = z
  .object({
    customerId: z.string().min(1, "Select a customer."),
    startDate: z.string().min(1, "Start date is required."),
    endDate: z.string().min(1, "End date is required."),
    status: z.string().min(1, "Select a status."),
  })
  .superRefine((values, ctx) => {
    if (values.endDate < values.startDate) {
      ctx.addIssue({
        code: "custom",
        path: ["endDate"],
        message: "End date must be on or after the start date.",
      });
    }
  });

type ContractFormValues = z.infer<typeof contractSchema>;

interface ContractFormProps {
  contractId?: string;
  initialCustomerId?: string;
}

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

export function ContractForm({
  contractId,
  initialCustomerId,
}: ContractFormProps) {
  const navigate = useNavigate();
  const editing = Boolean(contractId);

  const contractQuery = useContract(contractId ?? "");
  const createContract = useCreateContract();
  const updateContract = useUpdateContract();

  const customersQuery = useCustomers({ page: 1, limit: 100 });
  const servicesQuery = useServices({ page: 1, limit: 100 });

  const form = useForm<ContractFormValues>({
    resolver: zodResolver(contractSchema),
    defaultValues: {
      customerId: initialCustomerId ?? "",
      startDate: "",
      endDate: "",
      status: CONTRACT_STATUS.ACTIVE,
    },
  });

  const [items, setItems] = React.useState<ContractItemDraft[]>([]);
  const [itemDialogOpen, setItemDialogOpen] = React.useState(false);
  const [editingItemIndex, setEditingItemIndex] = React.useState<number | null>(null);
  const [loaded, setLoaded] = React.useState(false);

  React.useEffect(() => {
    if (contractQuery.isSuccess && contractQuery.data && !loaded) {
      const contract = contractQuery.data;
      form.reset({
        customerId: contract.customer_id,
        startDate: toDateInputValue(contract.start_date),
        endDate: toDateInputValue(contract.end_date),
        status: contract.status,
      });
      // eslint-disable-next-line react-hooks/set-state-in-effect -- one-time form hydration from fetched contract
      setItems((contract.items ?? []).map(toDraft));
      setLoaded(true);
    }
  }, [contractQuery.isSuccess, contractQuery.data, loaded, form]);

  const customerOptions =
    customersQuery.data?.data.map((customer) => ({
      value: customer.id,
      label: customer.name,
    })) ?? [];

  const handleSaveItem = (item: ContractItemDraft) => {
    setItems((prev) => {
      if (editingItemIndex === null) return [...prev, item];
      return prev.map((existing, index) =>
        index === editingItemIndex ? item : existing
      );
    });
  };

  const handleRemoveItem = (index: number) => {
    setItems((prev) => prev.filter((_, i) => i !== index));
  };

  const grandTotal = items.reduce(
    (sum, item) => sum + item.unitPrice * item.quantity,
    0
  );

  const itemColumns: DataTableColumn<ContractItemDraft>[] = [
    {
      key: "service",
      header: "Service",
      render: (row) =>
        servicesQuery.data?.data.find((service) => service.id === row.serviceId)
          ?.name ?? "-",
    },
    { key: "item_name", header: "Item Name", render: (row) => row.itemName },
    { key: "unit_price", header: "Unit Price", render: (row) => formatCurrency(row.unitPrice) },
    { key: "quantity", header: "Quantity", render: (row) => row.quantity },
    { key: "issue_date", header: "Issue Date", render: (row) => formatDate(row.issueDate) },
    { key: "renewal_date", header: "Renewal Date", render: (row) => formatDate(row.renewalDate) },
    { key: "status", header: "Status", render: (row) => <StatusBadge value={row.status} /> },
    { key: "total", header: "Total", render: (row) => formatCurrency(row.unitPrice * row.quantity) },
    {
      key: "actions",
      header: "Actions",
      render: (row, rowIndex) => (
        <div className="flex items-center gap-1">
          <Button
            variant="ghost"
            size="icon"
            onClick={() => {
              setEditingItemIndex(rowIndex);
              setItemDialogOpen(true);
            }}
            aria-label={`Edit item ${row.itemName}`}
          >
            <Pencil className="h-4 w-4" />
          </Button>
          <Button
            variant="ghost"
            size="icon"
            className="text-destructive hover:text-destructive"
            onClick={() => handleRemoveItem(rowIndex)}
            aria-label={`Remove item ${row.itemName}`}
          >
            <Trash2 className="h-4 w-4" />
          </Button>
        </div>
      ),
    },
  ];

  const handleSubmit = async (values: ContractFormValues) => {
    const payload = {
      customerId: values.customerId,
      startDate: values.startDate,
      endDate: values.endDate,
      status: values.status,
      items: items.map((item) => ({
        id: item.id,
        serviceId: item.serviceId,
        itemName: item.itemName,
        unitPrice: item.unitPrice,
        quantity: item.quantity,
        issueDate: item.issueDate,
        renewalDate: item.renewalDate,
        status: item.status,
      })),
    };

    if (contractId) {
      const updated = await updateContract.mutateAsync({ id: contractId, data: payload });
      navigate(ROUTES.CONTRACT_DETAILS(updated.id));
    } else {
      const created = await createContract.mutateAsync(payload);
      navigate(ROUTES.CONTRACT_DETAILS(created.id));
    }
  };

  const isLoading = editing && (contractQuery.isLoading || !loaded);
  const isSaving = createContract.isPending || updateContract.isPending;

  if (editing && contractQuery.isError) {
    return (
      <ErrorState
        title="Unable to load contract."
        error={contractQuery.error}
        onRetry={() => contractQuery.refetch()}
      />
    );
  }

  if (isLoading) {
    return <LoadingSpinner label="Loading contract..." />;
  }

  return (
    <form onSubmit={form.handleSubmit(handleSubmit)} className="space-y-6" noValidate>
      <PageHeader
        title={editing ? "Edit Contract" : "New Contract"}
        description={editing ? "Update the contract details and items." : "Create a contract with one or more items."}
        actions={
          <>
            <Button
              type="button"
              variant="outline"
              onClick={() =>
                navigate(
                  editing && contractId
                    ? ROUTES.CONTRACT_DETAILS(contractId)
                    : ROUTES.CONTRACTS
                )
              }
            >
              Cancel
            </Button>
            <Button type="submit" disabled={isSaving}>
              <Save className="h-4 w-4" />
              {isSaving ? "Saving..." : "Save Contract"}
            </Button>
          </>
        }
      />

      <SectionCard title="Contract Information" description="Customer and validity period.">
        <div className="space-y-4">
          <ComboboxField
            name="customerId"
            control={form.control}
            label="Customer"
            required
            options={customerOptions}
            placeholder="Select a customer"
            searchPlaceholder="Search customers..."
            emptyText="No customers found."
          />
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
            <DateField name="startDate" control={form.control} label="Start Date" required />
            <DateField name="endDate" control={form.control} label="End Date" required />
            <SelectField
              name="status"
              control={form.control}
              label="Status"
              required
              options={CONTRACT_STATUS_LIST.map((status) => ({ value: status, label: status }))}
            />
          </div>
        </div>
      </SectionCard>

      <SectionCard
        title="Contract Items"
        description="Services and products included in this contract."
        actions={
          <Button
            type="button"
            variant="outline"
            size="sm"
            onClick={() => {
              setEditingItemIndex(null);
              setItemDialogOpen(true);
            }}
          >
            <Plus className="h-4 w-4" />
            Add Item
          </Button>
        }
      >
        <DataTable
          columns={itemColumns}
          data={items}
          getRowId={(row, index) => row.id ?? `new-${index}`}
          emptyTitle="No items added."
          emptyDescription="Add at least one item to this contract."
        />
        <div className="mt-4 flex flex-col gap-2 rounded-md border bg-muted/50 p-4 text-sm sm:flex-row sm:items-center sm:justify-end sm:gap-6">
          <div className="flex items-center justify-between gap-6 sm:justify-start">
            <span className="text-muted-foreground">Items</span>
            <span className="font-semibold">{items.length}</span>
          </div>
          <div className="flex items-center justify-between gap-6 sm:justify-start">
            <span className="text-muted-foreground">Subtotal</span>
            <span className="font-semibold">{formatCurrency(grandTotal)}</span>
          </div>
          <div className="flex items-center justify-between gap-6 sm:justify-start">
            <span className="text-muted-foreground">Grand Total</span>
            <span className="text-base font-bold">{formatCurrency(grandTotal)}</span>
          </div>
        </div>
      </SectionCard>

      <ContractItemDialog
        open={itemDialogOpen}
        onOpenChange={setItemDialogOpen}
        item={editingItemIndex !== null ? items[editingItemIndex] : null}
        services={servicesQuery.data?.data ?? []}
        loadingServices={servicesQuery.isLoading}
        onSave={handleSaveItem}
      />
    </form>
  );
}
