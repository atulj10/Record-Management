import { z } from "zod";

export const customerSchema = z.object({
  name: z.string().min(1, "Name is required"),
  phone: z.string().optional(),
  email: z.string().email("Invalid email").optional(),
  address: z.string().optional(),
  notes: z.string().optional(),
});

export const contractItemSchema = z.object({
  machineName: z.string().min(1, "Machine name is required"),
  procedure: z.string().min(1, "Procedure is required"),
  quantity: z.number().int().positive("Quantity must be positive"),
  unitPrice: z.number().positive("Unit price must be positive"),
});

export const contractSchema = z.object({
  customerId: z.string().uuid("Invalid customer ID"),
  contractNumber: z.string().min(1, "Contract number is required"),
  startDate: z.string().datetime(),
  endDate: z.string().datetime(),
  status: z.string().default("active"),
  renewedFromContractId: z.string().uuid().optional(),
  subtotal: z.number().positive(),
  gstPercentage: z.number().min(0).max(100),
  gstAmount: z.number().positive(),
  grandTotal: z.number().positive(),
  notes: z.string().optional(),
  items: z.array(contractItemSchema).min(1, "At least one item is required"),
});

export type CreateCustomerInput = z.infer<typeof customerSchema>;
export type UpdateCustomerInput = Partial<CreateCustomerInput>;
export type CreateContractInput = z.infer<typeof contractSchema>;
export type UpdateContractInput = Partial<
  Omit<CreateContractInput, "items">
> & {
  items?: z.infer<typeof contractItemSchema>[];
};