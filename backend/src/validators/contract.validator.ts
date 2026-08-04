import { z } from "zod";

export const contractItemInputSchema = z.object({
  id: z.string().min(1).optional(),
  serviceId: z.string().min(1, "Service is required."),
  itemName: z.string().min(1, "Item name is required."),
  unitPrice: z
    .number({ error: "Unit price must be a number." })
    .positive("Unit price must be greater than 0."),
  quantity: z
    .number({ error: "Quantity must be a number." })
    .int("Quantity must be an integer.")
    .positive("Quantity must be greater than 0."),
  issueDate: z.coerce.date({ error: "Issue date is invalid." }),
  renewalDate: z.coerce.date({ error: "Renewal date is invalid." }),
  status: z.string().min(1).optional(),
});

export const createContractSchema = z
  .object({
    customerId: z.string().min(1, "Customer is required."),
    startDate: z.coerce.date({ error: "Start date is invalid." }),
    endDate: z.coerce.date({ error: "End date is invalid." }),
    status: z.string().min(1, "Status is required."),
    items: z
      .array(contractItemInputSchema)
      .min(1, "At least one item is required."),
  })
  .refine((data) => data.endDate > data.startDate, {
    message: "End date must be after start date.",
    path: ["endDate"],
  });

export const updateContractSchema = z
  .object({
    customerId: z.string().min(1).optional(),
    startDate: z.coerce.date({ error: "Start date is invalid." }).optional(),
    endDate: z.coerce.date({ error: "End date is invalid." }).optional(),
    status: z.string().min(1).optional(),
    items: z.array(contractItemInputSchema).optional(),
  })
  .refine((data) => Object.values(data).some((value) => value !== undefined), {
    message: "At least one field must be provided.",
  })
  .refine(
    (data) =>
      !data.startDate || !data.endDate || data.endDate > data.startDate,
    {
      message: "End date must be after start date.",
      path: ["endDate"],
    }
  );

export type CreateContractInput = z.infer<typeof createContractSchema>;
export type UpdateContractInput = z.infer<typeof updateContractSchema>;
export type ContractItemInput = z.infer<typeof contractItemInputSchema>;
