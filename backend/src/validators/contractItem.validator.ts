import { z } from "zod";

export const createContractItemSchema = z.object({
  contractId: z.string().min(1, "Contract is required."),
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

export const updateContractItemSchema = z
  .object({
    serviceId: z.string().min(1).optional(),
    itemName: z.string().min(1).optional(),
    unitPrice: z.number().positive("Unit price must be greater than 0.").optional(),
    quantity: z
      .number()
      .int("Quantity must be an integer.")
      .positive("Quantity must be greater than 0.")
      .optional(),
    issueDate: z.coerce.date({ error: "Issue date is invalid." }).optional(),
    renewalDate: z.coerce.date({ error: "Renewal date is invalid." }).optional(),
    status: z.string().min(1).optional(),
  })
  .refine((data) => Object.values(data).some((value) => value !== undefined), {
    message: "At least one field must be provided.",
  });

export type CreateContractItemInput = z.infer<typeof createContractItemSchema>;
export type UpdateContractItemInput = z.infer<typeof updateContractItemSchema>;
