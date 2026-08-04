import { z } from "zod";

const optionalString = z.string().optional();

export const createCustomerSchema = z.object({
  name: z.string().min(1, "Name is required."),
  email: z
    .string()
    .email("Invalid email address.")
    .optional()
    .or(z.literal("")),
  phone: optionalString,
  address: optionalString,
});

export const updateCustomerSchema = z
  .object({
    name: z.string().min(1, "Name is required.").optional(),
    email: z.string().email("Invalid email address.").optional().or(z.literal("")),
    phone: optionalString,
    address: optionalString,
  })
  .refine((data) => Object.values(data).some((value) => value !== undefined), {
    message: "At least one field must be provided.",
  });

export type CreateCustomerInput = z.infer<typeof createCustomerSchema>;
export type UpdateCustomerInput = z.infer<typeof updateCustomerSchema>;
