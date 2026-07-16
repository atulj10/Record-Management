import { z } from "zod";

export const customerFormSchema = z.object({
  name: z.string().min(1, "Name is required"),
  phone: z.string().optional(),
  email: z.string().email("Invalid email").optional().or(z.literal("")),
  address: z.string().optional(),
  notes: z.string().optional(),
});

export const contractFormSchema = z.object({
  customerId: z.string().min(1, "Customer ID is required"),
  contractNumber: z.string().min(1, "Contract number is required"),
  startDate: z.string().min(1, "Start date is required"),
  endDate: z.string().min(1, "End date is required"),
  subtotal: z.number({ error: "Subtotal must be a number" }).positive("Subtotal must be positive"),
  gstPercentage: z.number({ error: "GST must be a number" }).min(0, "GST must be 0 or more").max(100, "GST cannot exceed 100%"),
  gstAmount: z.number({ error: "GST amount must be a number" }).positive("GST amount must be positive"),
  grandTotal: z.number({ error: "Grand total must be a number" }).positive("Grand total must be positive"),
  notes: z.string().optional(),
});

export type CustomerFormData = z.infer<typeof customerFormSchema>;
export type ContractFormData = z.infer<typeof contractFormSchema>;