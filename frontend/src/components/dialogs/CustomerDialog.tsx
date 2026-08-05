import * as React from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";

import { FormDialog } from "./FormDialog";
import { TextField } from "@/components/forms/TextField";
import { TextAreaField } from "@/components/forms/TextAreaField";
import { useCreateCustomer, useUpdateCustomer } from "@/hooks/useCustomers";
import type { Customer } from "@/types";

const customerSchema = z.object({
  name: z.string().min(1, "Name is required."),
  email: z.union([z.email("Enter a valid email address."), z.literal("")]),
  phone: z.string().optional(),
  address: z.string().optional(),
});

type CustomerFormValues = z.infer<typeof customerSchema>;

interface CustomerDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  customer?: Customer;
}

export function CustomerDialog({
  open,
  onOpenChange,
  customer,
}: CustomerDialogProps) {
  const createCustomer = useCreateCustomer();
  const updateCustomer = useUpdateCustomer();
  const loading = createCustomer.isPending || updateCustomer.isPending;

  const form = useForm<CustomerFormValues>({
    resolver: zodResolver(customerSchema),
    defaultValues: {
      name: "",
      email: "",
      phone: "",
      address: "",
    },
  });

  React.useEffect(() => {
    if (open) {
      form.reset({
        name: customer?.name ?? "",
        email: customer?.email ?? "",
        phone: customer?.phone ?? "",
        address: customer?.address ?? "",
      });
    }
  }, [open, customer, form]);

  const onSubmit = async (values: CustomerFormValues) => {
    if (customer) {
      await updateCustomer.mutateAsync({ id: customer.id, data: values });
    } else {
      await createCustomer.mutateAsync(values);
    }
    onOpenChange(false);
  };

  return (
    <FormDialog
      open={open}
      onOpenChange={onOpenChange}
      title={customer ? "Edit Customer" : "Add Customer"}
      description="Customer information used across contracts and renewals."
      submitLabel={customer ? "Save Changes" : "Add Customer"}
      loading={loading}
      onSubmit={form.handleSubmit(onSubmit)}
    >
      <TextField
        name="name"
        control={form.control}
        label="Name"
        placeholder="e.g. Apollo Hospitals"
        required
        autoComplete="off"
      />
      <TextField
        name="email"
        control={form.control}
        label="Email"
        type="email"
        placeholder="contact@example.com"
        autoComplete="off"
      />
      <TextField
        name="phone"
        control={form.control}
        label="Phone"
        placeholder="e.g. 9876543210"
        autoComplete="off"
      />
      <TextAreaField
        name="address"
        control={form.control}
        label="Address"
        placeholder="Street, city, state"
      />
    </FormDialog>
  );
}
