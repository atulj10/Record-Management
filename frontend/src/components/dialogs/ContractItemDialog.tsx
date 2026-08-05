import * as React from "react";
import { useForm, useWatch } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";

import { FormDialog } from "./FormDialog";
import { ComboboxField } from "@/components/forms/ComboboxField";
import { TextField } from "@/components/forms/TextField";
import { DateField } from "@/components/forms/DateField";
import { SelectField } from "@/components/forms/SelectField";
import { useServices } from "@/hooks/useServices";
import { CONTRACT_ITEM_STATUS, CONTRACT_ITEM_STATUS_LIST } from "@/constants";
import { formatCurrency } from "@/utils/format";
import type { Service } from "@/types";

export interface ContractItemDraft {
  id?: string;
  serviceId: string;
  itemName: string;
  unitPrice: number;
  quantity: number;
  issueDate: string;
  renewalDate: string;
  status: string;
}

const toNumber = (value: unknown) =>
  value === "" || value === null || value === undefined ? NaN : value;

const itemSchema = z
  .object({
    serviceId: z.string().min(1, "Select a service."),
    itemName: z.string().min(1, "Item name is required."),
    unitPrice: z.preprocess(
      toNumber,
      z.coerce
        .number()
        .refine((value) => Number.isFinite(value), "Enter a valid unit price.")
        .refine((value) => value >= 0, "Enter a valid unit price.")
    ),
    quantity: z.preprocess(
      toNumber,
      z.coerce
        .number()
        .refine(
          (value) => Number.isInteger(value) && value >= 1,
          "Enter a valid quantity."
        )
    ),
    issueDate: z.string().min(1, "Issue date is required."),
    renewalDate: z.string().min(1, "Renewal date is required."),
    status: z.string().min(1, "Select a status."),
  })
  .superRefine((values, ctx) => {
    if (values.renewalDate < values.issueDate) {
      ctx.addIssue({
        code: "custom",
        path: ["renewalDate"],
        message: "Renewal date must be on or after the issue date.",
      });
    }
  });

type ItemFormValues = z.input<typeof itemSchema>;

interface ContractItemDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  item?: ContractItemDraft | null;
  services: Service[];
  loadingServices?: boolean;
  onSave: (item: ContractItemDraft) => void;
}

export function ContractItemDialog({
  open,
  onOpenChange,
  item,
  services,
  loadingServices = false,
  onSave,
}: ContractItemDialogProps) {
  const { data: servicesData, isLoading } = useServices({
    page: 1,
    limit: 100,
  });
  const serviceOptions =
    services.length > 0
      ? services.map((service) => ({ value: service.id, label: service.name }))
      : (servicesData?.data ?? []).map((service) => ({
          value: service.id,
          label: service.name,
        }));

  const form = useForm<ItemFormValues>({
    resolver: zodResolver(itemSchema),
    defaultValues: {
      serviceId: "",
      itemName: "",
      unitPrice: "",
      quantity: "",
      issueDate: "",
      renewalDate: "",
      status: CONTRACT_ITEM_STATUS.ACTIVE,
    },
  });

  const watched = useWatch({ control: form.control });
  const previewTotal =
    Number(watched.unitPrice) * Number(watched.quantity) || 0;

  React.useEffect(() => {
    if (open) {
      form.reset({
        serviceId: item?.serviceId ?? "",
        itemName: item?.itemName ?? "",
        unitPrice: item?.unitPrice ?? "",
        quantity: item?.quantity ?? "",
        issueDate: item?.issueDate ?? "",
        renewalDate: item?.renewalDate ?? "",
        status: item?.status ?? CONTRACT_ITEM_STATUS.ACTIVE,
      });
    }
  }, [open, item, form]);

  const handleSubmit = async (values: ItemFormValues) => {
    onSave({
      id: item?.id,
      serviceId: values.serviceId,
      itemName: values.itemName,
      unitPrice: Number(values.unitPrice),
      quantity: Number(values.quantity),
      issueDate: values.issueDate,
      renewalDate: values.renewalDate,
      status: values.status,
    });
    onOpenChange(false);
  };

  const isServicesLoading = loadingServices || isLoading;

  return (
    <FormDialog
      open={open}
      onOpenChange={onOpenChange}
      title={item ? "Edit Contract Item" : "Add Contract Item"}
      description="Item details are saved with the contract."
      submitLabel={item ? "Save Item" : "Add Item"}
      onSubmit={form.handleSubmit(handleSubmit)}
    >
      <ComboboxField
        name="serviceId"
        control={form.control}
        label="Service"
        required
        options={serviceOptions}
        placeholder={isServicesLoading ? "Loading services..." : "Select a service"}
        searchPlaceholder="Search services..."
        emptyText="No services found."
      />
      <TextField
        name="itemName"
        control={form.control}
        label="Item Name"
        placeholder="e.g. Annual QA Testing"
        required
        autoComplete="off"
      />
      <div className="grid grid-cols-2 gap-4">
        <TextField
          name="unitPrice"
          control={form.control}
          label="Unit Price"
          type="number"
          min={0}
          step="0.01"
          placeholder="0.00"
          required
          autoComplete="off"
        />
        <TextField
          name="quantity"
          control={form.control}
          label="Quantity"
          type="number"
          min={1}
          step={1}
          placeholder="1"
          required
          autoComplete="off"
        />
      </div>
      <div className="grid grid-cols-2 gap-4">
        <DateField name="issueDate" control={form.control} label="Issue Date" required />
        <DateField
          name="renewalDate"
          control={form.control}
          label="Renewal Date"
          required
        />
      </div>
      <SelectField
        name="status"
        control={form.control}
        label="Status"
        required
        options={CONTRACT_ITEM_STATUS_LIST.map((status) => ({
          value: status,
          label: status,
        }))}
      />
      <div className="flex items-center justify-between rounded-md border bg-muted/50 px-3 py-2 text-sm">
        <span className="text-muted-foreground">Item Total (preview)</span>
        <span className="font-semibold">{formatCurrency(previewTotal)}</span>
      </div>
    </FormDialog>
  );
}
