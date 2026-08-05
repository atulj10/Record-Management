import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";

import { getErrorMessage } from "@/api/axios";
import { userApi, type UserListParams } from "@/api/user.api";
import {
  type CreateUserPayload,
  type UpdateUserPayload,
} from "@/api/user.api";
import { queryKeys } from "@/constants";
import { toast } from "@/components/ui/toast";

export function useUsers(params: UserListParams) {
  return useQuery({
    queryKey: queryKeys.users.list(params),
    queryFn: () => userApi.list(params),
  });
}

export function useUser(id: string) {
  return useQuery({
    queryKey: queryKeys.users.detail(id),
    queryFn: () => userApi.detail(id),
    enabled: Boolean(id),
  });
}

export function useCreateUser() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (payload: CreateUserPayload) => userApi.create(payload),
    onSuccess: () => {
      toast({ title: "User created successfully." });
      queryClient.invalidateQueries({ queryKey: queryKeys.users.all });
    },
    onError: (error) => {
      toast({
        title: "Unable to create user.",
        description: getErrorMessage(error),
        variant: "error",
      });
    },
  });
}

export function useUpdateUser() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ id, data }: { id: string; data: UpdateUserPayload }) =>
      userApi.update(id, data),
    onSuccess: () => {
      toast({ title: "User updated successfully." });
      queryClient.invalidateQueries({ queryKey: queryKeys.users.all });
    },
    onError: (error) => {
      toast({
        title: "Unable to update user.",
        description: getErrorMessage(error),
        variant: "error",
      });
    },
  });
}

export function useDeleteUser() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (id: string) => userApi.delete(id),
    onSuccess: () => {
      toast({ title: "User deleted successfully." });
      queryClient.invalidateQueries({ queryKey: queryKeys.users.all });
    },
    onError: (error) => {
      toast({
        title: "Unable to delete user.",
        description: getErrorMessage(error),
        variant: "error",
      });
    },
  });
}

export function useRestoreUser() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (id: string) => userApi.restore(id),
    onSuccess: () => {
      toast({ title: "User restored successfully." });
      queryClient.invalidateQueries({ queryKey: queryKeys.users.all });
    },
    onError: (error) => {
      toast({
        title: "Unable to restore user.",
        description: getErrorMessage(error),
        variant: "error",
      });
    },
  });
}
