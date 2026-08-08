import { Link, useNavigate } from "react-router-dom";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Loader2 } from "lucide-react";

import { AuthShell } from "./auth/AuthShell";
import { FloatingField } from "@/components/forms/FloatingField";
import { useRegister } from "@/hooks/useAuth";
import { ROUTES } from "@/constants";

const registerSchema = z
  .object({
    organizationName: z.string().min(1, "Organization name is required."),
    abbreviation: z
      .string()
      .min(1, "Abbreviation is required.")
      .max(10, "Maximum 10 characters."),
    ownerName: z.string().min(1, "Owner name is required."),
    email: z.email("Enter a valid email address."),
    password: z.string().min(8, "Password must be at least 8 characters."),
  })
  .superRefine((values, ctx) => {
    if (values.abbreviation !== values.abbreviation.toUpperCase()) {
      ctx.addIssue({
        code: "custom",
        path: ["abbreviation"],
        message: "Abbreviation must be uppercase.",
      });
    }
  });

type RegisterFormValues = z.infer<typeof registerSchema>;

export function RegisterPage() {
  const navigate = useNavigate();
  const register = useRegister();

  const form = useForm<RegisterFormValues>({
    resolver: zodResolver(registerSchema),
    defaultValues: {
      organizationName: "",
      abbreviation: "",
      ownerName: "",
      email: "",
      password: "",
    },
  });

  const onSubmit = async (values: RegisterFormValues) => {
    await register.mutateAsync(values);
    navigate(ROUTES.ORGANIZATION, { replace: true });
  };

  return (
    <AuthShell
      title="Create Your Organization"
      subtitle="Start managing contracts, customers and renewals."
    >
      <form
        onSubmit={form.handleSubmit(onSubmit)}
        className="flex flex-col items-center gap-[35px]"
        noValidate
      >
        <FloatingField
          name="organizationName"
          control={form.control}
          label="Organization Name"
          required
          autoComplete="off"
        />
        <FloatingField
          name="abbreviation"
          control={form.control}
          label="Abbreviation"
          required
          autoComplete="off"
          onInputChange={(value) => value.toUpperCase()}
        />
        <FloatingField
          name="ownerName"
          control={form.control}
          label="Owner Name"
          required
          autoComplete="off"
        />
        <FloatingField
          name="email"
          control={form.control}
          label="Email"
          type="email"
          required
          autoComplete="email"
        />
        <FloatingField
          name="password"
          control={form.control}
          label="Password"
          type="password"
          required
          autoComplete="new-password"
        />
        <button type="submit" className="auth-enter" disabled={register.isPending}>
          {register.isPending ? (
            <Loader2 className="h-4 w-4 animate-spin" />
          ) : (
            "Create account"
          )}
        </button>
      </form>
      <p className="auth-switch">
        Already have an account?{" "}
        <Link to={ROUTES.LOGIN}>Sign in</Link>
      </p>
    </AuthShell>
  );
}
