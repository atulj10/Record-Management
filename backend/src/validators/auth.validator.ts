import { z } from "zod";

export const registerSchema = z.object({
  organizationName: z.string().min(1, "Organization name is required."),
  abbreviation: z
    .string()
    .min(1, "Abbreviation is required.")
    .toUpperCase()
    .regex(/^[A-Z0-9]+$/, "Abbreviation must contain only letters and numbers."),
  ownerName: z.string().min(1, "Owner name is required."),
  email: z.string().email("Invalid email address."),
  password: z.string().min(8, "Password must be at least 8 characters."),
});

export const loginSchema = z.object({
  email: z.string().email("Invalid email address."),
  password: z.string().min(1, "Password is required."),
});

export type RegisterInput = z.infer<typeof registerSchema>;
export type LoginInput = z.infer<typeof loginSchema>;
