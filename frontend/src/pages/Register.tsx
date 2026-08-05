import { Link, useNavigate } from "react-router-dom";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Loader2 } from "lucide-react";

import { AuthShell } from "./auth/AuthShell";
import { TextField } from "@/components/forms/TextField";
import { Button } from "@/components/ui/button";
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
      title="Create your organization"
      subtitle="Start managing contracts, customers and renewals."
    >
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4" noValidate>
        <TextField
          name="organizationName"
          control={form.control}
          label="Organization Name"
          placeholder="e.g. ABC Healthcare"
          required
          autoComplete="off"
        />
        <div className="grid grid-cols-2 gap-4">
          <TextField
            name="abbreviation"
            control={form.control}
            label="Abbreviation"
            placeholder="ABC"
            required
            autoComplete="off"
            onInputChange={(value) => value.toUpperCase()}
          />
          <TextField
            name="ownerName"
            control={form.control}
            label="Owner Name"
            placeholder="e.g. Ramesh Kumar"
            required
            autoComplete="off"
          />
        </div>
        <TextField
          name="email"
          control={form.control}
          label="Email"
          type="email"
          placeholder="you@example.com"
          required
          autoComplete="email"
        />
        <TextField
          name="password"
          control={form.control}
          label="Password"
          type="password"
          placeholder="Minimum 8 characters"
          required
          autoComplete="new-password"
        />
        <Button type="submit" className="w-full" disabled={register.isPending}>
          {register.isPending && <Loader2 className="h-4 w-4 animate-spin" />}
          {register.isPending ? "Creating account..." : "Create account"}
        </Button>
      </form>
      <p className="mt-4 text-center text-sm text-muted-foreground">
        Already have an account?{" "}
        <Link to={ROUTES.LOGIN} className="font-medium text-primary hover:underline">
          Sign in
        </Link>
      </p>
    </AuthShell>
  );
}
