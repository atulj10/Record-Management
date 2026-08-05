import { useMutation, useQueryClient } from "@tanstack/react-query";

import { getErrorMessage } from "@/api/axios";
import { queryKeys } from "@/constants";
import { toast } from "@/components/ui/toast";
import { useAuth } from "@/context/AuthContext";
import type { LoginPayload, RegisterPayload } from "@/types";

export function useLogin() {
  const { login } = useAuth();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ email, password }: LoginPayload) => login(email, password),
    onSuccess: () => {
      toast({ title: "Login successful." });
      queryClient.invalidateQueries({ queryKey: queryKeys.auth.me });
    },
    onError: (error) => {
      toast({
        title: "Login failed.",
        description: getErrorMessage(error),
        variant: "error",
      });
    },
  });
}

export function useRegister() {
  const { register } = useAuth();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (payload: RegisterPayload) => register(payload),
    onSuccess: () => {
      toast({ title: "Organization registered successfully." });
      queryClient.invalidateQueries({ queryKey: queryKeys.auth.me });
    },
    onError: (error) => {
      toast({
        title: "Registration failed.",
        description: getErrorMessage(error),
        variant: "error",
      });
    },
  });
}
