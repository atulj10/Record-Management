import * as React from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";

import { FormDialog } from "./FormDialog";
import { TextField } from "@/components/forms/TextField";
import { SelectField } from "@/components/forms/SelectField";
import { useCreateUser, useUpdateUser } from "@/hooks/useUsers";
import { ROLE_LIST } from "@/constants";
import type { Role, User } from "@/types";

const makeUserSchema = (editing: boolean) =>
  z
    .object({
      name: z.string().min(1, "Name is required."),
      email: z.email("Enter a valid email address."),
      password: z.string().optional(),
      role: z.enum(ROLE_LIST, "Select a role."),
    })
    .superRefine((values, ctx) => {
      if (!editing && !values.password) {
        ctx.addIssue({
          code: "custom",
          path: ["password"],
          message: "Password is required.",
        });
      }
      if (values.password && values.password.length < 8) {
        ctx.addIssue({
          code: "custom",
          path: ["password"],
          message: "Password must be at least 8 characters.",
        });
      }
    });

type UserFormValues = z.infer<ReturnType<typeof makeUserSchema>>;

interface UserDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  user?: User;
}

export function UserDialog({ open, onOpenChange, user }: UserDialogProps) {
  const editing = Boolean(user);
  const createUser = useCreateUser();
  const updateUser = useUpdateUser();
  const loading = createUser.isPending || updateUser.isPending;

  const form = useForm<UserFormValues>({
    resolver: zodResolver(makeUserSchema(editing)),
    defaultValues: {
      name: "",
      email: "",
      password: "",
      role: "EMPLOYEE",
    },
  });

  React.useEffect(() => {
    if (open) {
      form.reset({
        name: user?.name ?? "",
        email: user?.email ?? "",
        password: "",
        role: user?.role ?? "EMPLOYEE",
      });
    }
  }, [open, user, form]);

  const onSubmit = async (values: UserFormValues) => {
    const base = {
      name: values.name,
      email: values.email,
      role: values.role as Role,
    };
    if (user) {
      await updateUser.mutateAsync({
        id: user.id,
        data: { ...base, password: values.password || undefined },
      });
    } else {
      await createUser.mutateAsync({
        ...base,
        password: values.password ?? "",
      });
    }
    onOpenChange(false);
  };

  return (
    <FormDialog
      open={open}
      onOpenChange={onOpenChange}
      title={user ? "Edit User" : "Add User"}
      description="Team members with access to this organization's records."
      submitLabel={user ? "Save Changes" : "Add User"}
      loading={loading}
      onSubmit={form.handleSubmit(onSubmit)}
    >
      <TextField
        name="name"
        control={form.control}
        label="Name"
        placeholder="e.g. Ramesh Kumar"
        required
        autoComplete="off"
      />
      <TextField
        name="email"
        control={form.control}
        label="Email"
        type="email"
        placeholder="name@example.com"
        required
        autoComplete="off"
      />
      <TextField
        name="password"
        control={form.control}
        label="Password"
        type="password"
        placeholder={user ? "Leave blank to keep current" : "Minimum 8 characters"}
        required={!user}
        autoComplete="new-password"
      />
      <SelectField
        name="role"
        control={form.control}
        label="Role"
        required
        options={ROLE_LIST.map((role) => ({ value: role, label: role }))}
      />
    </FormDialog>
  );
}
