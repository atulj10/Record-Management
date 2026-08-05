import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";

import { getErrorMessage } from "@/api/axios";
import {
  contractItemApi,
  type ContractItemListParams,
  type CreateContractItemPayload,
  type UpdateContractItemPayload,
} from "@/api/contractItem.api";
import { queryKeys } from "@/constants";
import { toast } from "@/components/ui/toast";

export function useContractItems(params: ContractItemListParams) {
  return useQuery({
    queryKey: queryKeys.contractItems.list(params),
    queryFn: () => contractItemApi.list(params),
  });
}

export function useContractItem(id: string) {
  return useQuery({
    queryKey: queryKeys.contractItems.detail(id),
    queryFn: () => contractItemApi.detail(id),
    enabled: Boolean(id),
  });
}

function invalidateContractRelated(
  queryClient: ReturnType<typeof useQueryClient>,
  contractId?: string
) {
  queryClient.invalidateQueries({ queryKey: queryKeys.contractItems.all });
  if (contractId) {
    queryClient.invalidateQueries({
      queryKey: queryKeys.contracts.detail(contractId),
    });
  }
  queryClient.invalidateQueries({ queryKey: queryKeys.contracts.all });
}

export function useCreateContractItem() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (payload: CreateContractItemPayload) =>
      contractItemApi.create(payload),
    onSuccess: (_data, variables) => {
      toast({ title: "Contract item created successfully." });
      invalidateContractRelated(queryClient, variables.contractId);
    },
    onError: (error) => {
      toast({
        title: "Unable to create contract item.",
        description: getErrorMessage(error),
        variant: "error",
      });
    },
  });
}

export function useUpdateContractItem() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({
      id,
      data,
    }: {
      id: string;
      data: UpdateContractItemPayload;
    }) => contractItemApi.update(id, data),
    onSuccess: (item) => {
      toast({ title: "Contract item updated successfully." });
      invalidateContractRelated(queryClient, item.contract_id);
    },
    onError: (error) => {
      toast({
        title: "Unable to update contract item.",
        description: getErrorMessage(error),
        variant: "error",
      });
    },
  });
}

export function useDeleteContractItem() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ id }: { id: string; contractId?: string }) =>
      contractItemApi.delete(id),
    onSuccess: (_data, variables) => {
      toast({ title: "Contract item deleted successfully." });
      invalidateContractRelated(queryClient, variables.contractId);
    },
    onError: (error) => {
      toast({
        title: "Unable to delete contract item.",
        description: getErrorMessage(error),
        variant: "error",
      });
    },
  });
}

export function useRestoreContractItem() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (id: string) => contractItemApi.restore(id),
    onSuccess: (item) => {
      toast({ title: "Contract item restored successfully." });
      invalidateContractRelated(queryClient, item.contract_id);
    },
    onError: (error) => {
      toast({
        title: "Unable to restore contract item.",
        description: getErrorMessage(error),
        variant: "error",
      });
    },
  });
}
