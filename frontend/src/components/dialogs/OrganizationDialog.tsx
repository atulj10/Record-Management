import * as React from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";

import { FormDialog } from "./FormDialog";
import { TextField } from "@/components/forms/TextField";
import { TextAreaField } from "@/components/forms/TextAreaField";
import { useUpdateOrganization } from "@/hooks/useOrganization";
import type { Organization } from "@/types";

const organizationSchema = z.object({
  name: z.string().min(1, "Organization name is required."),
  abbreviation: z
    .string()
    .min(1, "Abbreviation is required.")
    .max(10, "Maximum 10 characters."),
  email: z.email("Enter a valid email address."),
  phone: z.string().optional(),
  address: z.string().optional(),
});

type OrganizationFormValues = z.infer<typeof organizationSchema>;

interface OrganizationDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  organization?: Organization;
}

export function OrganizationDialog({
  open,
  onOpenChange,
  organization,
}: OrganizationDialogProps) {
  const updateOrganization = useUpdateOrganization();

  const form = useForm<OrganizationFormValues>({
    resolver: zodResolver(organizationSchema),
    defaultValues: {
      name: "",
      abbreviation: "",
      email: "",
      phone: "",
      address: "",
    },
  });

  React.useEffect(() => {
    if (open && organization) {
      form.reset({
        name: organization.name,
        abbreviation: organization.abbreviation,
        email: organization.email,
        phone: organization.phone ?? "",
        address: organization.address ?? "",
      });
    }
  }, [open, organization, form]);

  const onSubmit = async (values: OrganizationFormValues) => {
    await updateOrganization.mutateAsync({
      name: values.name,
      abbreviation: values.abbreviation.toUpperCase(),
      email: values.email,
      phone: values.phone || null,
      address: values.address || null,
    });
    onOpenChange(false);
  };

  return (
    <FormDialog
      open={open}
      onOpenChange={onOpenChange}
      title="Edit Organization"
      description="Your organization's public details."
      submitLabel="Save Changes"
      loading={updateOrganization.isPending}
      onSubmit={form.handleSubmit(onSubmit)}
    >
      <TextField
        name="name"
        control={form.control}
        label="Organization Name"
        placeholder="e.g. ABC Healthcare"
        required
        autoComplete="off"
      />
      <TextField
        name="abbreviation"
        control={form.control}
        label="Abbreviation"
        placeholder="e.g. ABC"
        required
        autoComplete="off"
        onInputChange={(value) => value.toUpperCase()}
      />
      <TextField
        name="email"
        control={form.control}
        label="Email"
        type="email"
        placeholder="abc@example.com"
        required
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
