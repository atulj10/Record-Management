import * as React from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";

import { FormDialog } from "./FormDialog";
import { TextField } from "@/components/forms/TextField";
import { TextAreaField } from "@/components/forms/TextAreaField";
import { ColorField } from "@/components/forms/ColorField";
import { useCreateService, useUpdateService } from "@/hooks/useServices";
import type { Service } from "@/types";

const serviceSchema = z.object({
  name: z.string().min(1, "Service name is required."),
  description: z.string().optional(),
  color: z.string().optional(),
});

type ServiceFormValues = z.infer<typeof serviceSchema>;

interface ServiceDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  service?: Service;
}

export function ServiceDialog({
  open,
  onOpenChange,
  service,
}: ServiceDialogProps) {
  const createService = useCreateService();
  const updateService = useUpdateService();
  const loading = createService.isPending || updateService.isPending;

  const form = useForm<ServiceFormValues>({
    resolver: zodResolver(serviceSchema),
    defaultValues: {
      name: "",
      description: "",
      color: "",
    },
  });

  React.useEffect(() => {
    if (open) {
      form.reset({
        name: service?.name ?? "",
        description: service?.description ?? "",
        color: service?.color ?? "",
      });
    }
  }, [open, service, form]);

  const onSubmit = async (values: ServiceFormValues) => {
    const payload = {
      name: values.name,
      description: values.description || undefined,
      color: values.color || undefined,
    };
    if (service) {
      await updateService.mutateAsync({ id: service.id, data: payload });
    } else {
      await createService.mutateAsync(payload);
    }
    onOpenChange(false);
  };

  return (
    <FormDialog
      open={open}
      onOpenChange={onOpenChange}
      title={service ? "Edit Service" : "Add Service"}
      description="A service offered by your organization (e.g. QA Testing, AMC)."
      submitLabel={service ? "Save Changes" : "Add Service"}
      loading={loading}
      onSubmit={form.handleSubmit(onSubmit)}
    >
      <TextField
        name="name"
        control={form.control}
        label="Service Name"
        placeholder="e.g. QA Testing"
        required
        autoComplete="off"
      />
      <TextAreaField
        name="description"
        control={form.control}
        label="Description"
        placeholder="Optional service details"
      />
      <ColorField
        name="color"
        control={form.control}
        label="Color"
      />
    </FormDialog>
  );
}
