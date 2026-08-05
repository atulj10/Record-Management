import { Link, useNavigate } from "react-router-dom";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Loader2 } from "lucide-react";

import { AuthShell } from "./auth/AuthShell";
import { TextField } from "@/components/forms/TextField";
import { Button } from "@/components/ui/button";
import { useLogin } from "@/hooks/useAuth";
import { ROUTES } from "@/constants";

const loginSchema = z.object({
  email: z.email("Enter a valid email address."),
  password: z.string().min(1, "Password is required."),
});

type LoginFormValues = z.infer<typeof loginSchema>;

export function LoginPage() {
  const navigate = useNavigate();
  const login = useLogin();

  const form = useForm<LoginFormValues>({
    resolver: zodResolver(loginSchema),
    defaultValues: { email: "", password: "" },
  });

  const onSubmit = async (values: LoginFormValues) => {
    await login.mutateAsync(values);
    navigate(ROUTES.ORGANIZATION, { replace: true });
  };

  return (
    <AuthShell title="Welcome back" subtitle="Sign in to manage your records.">
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4" noValidate>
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
          placeholder="Your password"
          required
          autoComplete="current-password"
        />
        <Button type="submit" className="w-full" disabled={login.isPending}>
          {login.isPending && <Loader2 className="h-4 w-4 animate-spin" />}
          {login.isPending ? "Signing in..." : "Sign in"}
        </Button>
      </form>
      <p className="mt-4 text-center text-sm text-muted-foreground">
        New organization?{" "}
        <Link to={ROUTES.REGISTER} className="font-medium text-primary hover:underline">
          Create an account
        </Link>
      </p>
    </AuthShell>
  );
}
