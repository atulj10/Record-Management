import { z } from "zod";
import { ROLES } from "../constants/roles";

export const createUserSchema = z.object({
  name: z.string().min(1, "Name is required."),
  email: z.string().email("Invalid email address."),
  password: z.string().min(8, "Password must be at least 8 characters."),
  role: z
    .enum([ROLES.OWNER, ROLES.ADMIN, ROLES.EMPLOYEE])
    .default(ROLES.EMPLOYEE),
});

export const updateUserSchema = z
  .object({
    name: z.string().min(1, "Name is required.").optional(),
    email: z.string().email("Invalid email address.").optional(),
    password: z.string().min(8, "Password must be at least 8 characters.").optional(),
    role: z.enum([ROLES.OWNER, ROLES.ADMIN, ROLES.EMPLOYEE]).optional(),
  })
  .refine((data) => Object.values(data).some((value) => value !== undefined), {
    message: "At least one field must be provided.",
  });

export type CreateUserInput = z.infer<typeof createUserSchema>;
export type UpdateUserInput = z.infer<typeof updateUserSchema>;
