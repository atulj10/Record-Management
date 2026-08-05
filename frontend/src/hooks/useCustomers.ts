import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";

import { getErrorMessage } from "@/api/axios";
import {
  customerApi,
  type CustomerListParams,
  type CreateCustomerPayload,
  type UpdateCustomerPayload,
} from "@/api/customer.api";
import { queryKeys } from "@/constants";
import { toast } from "@/components/ui/toast";

export function useCustomers(params: CustomerListParams) {
  return useQuery({
    queryKey: queryKeys.customers.list(params),
    queryFn: () => customerApi.list(params),
  });
}

export function useCustomer(id: string) {
  return useQuery({
    queryKey: queryKeys.customers.detail(id),
    queryFn: () => customerApi.detail(id),
    enabled: Boolean(id),
  });
}

export function useCreateCustomer() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (payload: CreateCustomerPayload) => customerApi.create(payload),
    onSuccess: () => {
      toast({ title: "Customer created successfully." });
      queryClient.invalidateQueries({ queryKey: queryKeys.customers.all });
    },
    onError: (error) => {
      toast({
        title: "Unable to create customer.",
        description: getErrorMessage(error),
        variant: "error",
      });
    },
  });
}

export function useUpdateCustomer() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ id, data }: { id: string; data: UpdateCustomerPayload }) =>
      customerApi.update(id, data),
    onSuccess: () => {
      toast({ title: "Customer updated successfully." });
      queryClient.invalidateQueries({ queryKey: queryKeys.customers.all });
    },
    onError: (error) => {
      toast({
        title: "Unable to update customer.",
        description: getErrorMessage(error),
        variant: "error",
      });
    },
  });
}

export function useDeleteCustomer() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (id: string) => customerApi.delete(id),
    onSuccess: () => {
      toast({ title: "Customer deleted successfully." });
      queryClient.invalidateQueries({ queryKey: queryKeys.customers.all });
    },
    onError: (error) => {
      toast({
        title: "Unable to delete customer.",
        description: getErrorMessage(error),
        variant: "error",
      });
    },
  });
}

export function useRestoreCustomer() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (id: string) => customerApi.restore(id),
    onSuccess: () => {
      toast({ title: "Customer restored successfully." });
      queryClient.invalidateQueries({ queryKey: queryKeys.customers.all });
    },
    onError: (error) => {
      toast({
        title: "Unable to restore customer.",
        description: getErrorMessage(error),
        variant: "error",
      });
    },
  });
}
