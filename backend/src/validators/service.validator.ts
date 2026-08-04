import { z } from "zod";

export const createServiceSchema = z.object({
  name: z.string().min(1, "Name is required."),
  description: z.string().optional(),
  color: z.string().optional(),
});

export const updateServiceSchema = z
  .object({
    name: z.string().min(1, "Name is required.").optional(),
    description: z.string().optional().nullable(),
    color: z.string().optional().nullable(),
  })
  .refine((data) => Object.values(data).some((value) => value !== undefined), {
    message: "At least one field must be provided.",
  });

export type CreateServiceInput = z.infer<typeof createServiceSchema>;
export type UpdateServiceInput = z.infer<typeof updateServiceSchema>;
