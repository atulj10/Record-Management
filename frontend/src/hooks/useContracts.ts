import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";

import { getErrorMessage } from "@/api/axios";
import {
  contractApi,
  type ContractListParams,
  type CreateContractPayload,
  type UpdateContractPayload,
} from "@/api/contract.api";
import { queryKeys } from "@/constants";
import { toast } from "@/components/ui/toast";

export function useContracts(params: ContractListParams) {
  return useQuery({
    queryKey: queryKeys.contracts.list(params),
    queryFn: () => contractApi.list(params),
  });
}

export function useContract(id: string) {
  return useQuery({
    queryKey: queryKeys.contracts.detail(id),
    queryFn: () => contractApi.detail(id),
    enabled: Boolean(id),
  });
}

export function useCreateContract() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (payload: CreateContractPayload) => contractApi.create(payload),
    onSuccess: () => {
      toast({ title: "Contract created successfully." });
      queryClient.invalidateQueries({ queryKey: queryKeys.contracts.all });
      queryClient.invalidateQueries({ queryKey: queryKeys.customers.all });
    },
    onError: (error) => {
      toast({
        title: "Unable to create contract.",
        description: getErrorMessage(error),
        variant: "error",
      });
    },
  });
}

export function useUpdateContract() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ id, data }: { id: string; data: UpdateContractPayload }) =>
      contractApi.update(id, data),
    onSuccess: () => {
      toast({ title: "Contract updated successfully." });
      queryClient.invalidateQueries({ queryKey: queryKeys.contracts.all });
      queryClient.invalidateQueries({ queryKey: queryKeys.customers.all });
    },
    onError: (error) => {
      toast({
        title: "Unable to update contract.",
        description: getErrorMessage(error),
        variant: "error",
      });
    },
  });
}

export function useDeleteContract() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (id: string) => contractApi.delete(id),
    onSuccess: () => {
      toast({ title: "Contract deleted successfully." });
      queryClient.invalidateQueries({ queryKey: queryKeys.contracts.all });
      queryClient.invalidateQueries({ queryKey: queryKeys.customers.all });
    },
    onError: (error) => {
      toast({
        title: "Unable to delete contract.",
        description: getErrorMessage(error),
        variant: "error",
      });
    },
  });
}

export function useRestoreContract() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (id: string) => contractApi.restore(id),
    onSuccess: () => {
      toast({ title: "Contract restored successfully." });
      queryClient.invalidateQueries({ queryKey: queryKeys.contracts.all });
      queryClient.invalidateQueries({ queryKey: queryKeys.customers.all });
    },
    onError: (error) => {
      toast({
        title: "Unable to restore contract.",
        description: getErrorMessage(error),
        variant: "error",
      });
    },
  });
}
