import { Link, useNavigate } from "react-router-dom";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Loader2 } from "lucide-react";

import { AuthShell } from "./auth/AuthShell";
import { FloatingField } from "@/components/forms/FloatingField";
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
    <AuthShell title="Welcome Back" subtitle="Sign in to manage your records.">
      <form
        onSubmit={form.handleSubmit(onSubmit)}
        className="flex flex-col items-center gap-[35px]"
        noValidate
      >
        <FloatingField
          name="email"
          control={form.control}
          label="Email"
          type="email"
          required
          autoComplete="email"
          className="w-full"
        />
        <FloatingField
          name="password"
          control={form.control}
          label="Password"
          type="password"
          required
          autoComplete="current-password"
          className="w-full"
        />
        <button type="submit" className="auth-enter" disabled={login.isPending}>
          {login.isPending ? (
            <Loader2 className="h-4 w-4 animate-spin" />
          ) : (
            "Sign in"
          )}
        </button>
      </form>
      <p className="auth-switch">
        New organization?{" "}
        <Link to={ROUTES.REGISTER}>Create an account</Link>
      </p>
    </AuthShell>
  );
}
