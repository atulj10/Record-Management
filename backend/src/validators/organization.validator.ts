import { z } from "zod";

export const updateOrganizationSchema = z
  .object({
    name: z.string().min(1, "Name is required.").optional(),
    abbreviation: z
      .string()
      .min(1, "Abbreviation is required.")
      .toUpperCase()
      .regex(/^[A-Z0-9]+$/, "Abbreviation must contain only letters and numbers.")
      .optional(),
    email: z.string().email("Invalid email address.").optional(),
    phone: z.string().optional().nullable(),
    address: z.string().optional().nullable(),
  })
  .refine((data) => Object.values(data).some((value) => value !== undefined), {
    message: "At least one field must be provided.",
  });

export type UpdateOrganizationInput = z.infer<typeof updateOrganizationSchema>;
