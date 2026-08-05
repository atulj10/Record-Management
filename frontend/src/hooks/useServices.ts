import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";

import { getErrorMessage } from "@/api/axios";
import {
  serviceApi,
  type ServiceListParams,
  type CreateServicePayload,
  type UpdateServicePayload,
} from "@/api/service.api";
import { queryKeys } from "@/constants";
import { toast } from "@/components/ui/toast";

export function useServices(params: ServiceListParams) {
  return useQuery({
    queryKey: queryKeys.services.list(params),
    queryFn: () => serviceApi.list(params),
  });
}

export function useService(id: string) {
  return useQuery({
    queryKey: queryKeys.services.detail(id),
    queryFn: () => serviceApi.detail(id),
    enabled: Boolean(id),
  });
}

export function useCreateService() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (payload: CreateServicePayload) => serviceApi.create(payload),
    onSuccess: () => {
      toast({ title: "Service created successfully." });
      queryClient.invalidateQueries({ queryKey: queryKeys.services.all });
    },
    onError: (error) => {
      toast({
        title: "Unable to create service.",
        description: getErrorMessage(error),
        variant: "error",
      });
    },
  });
}

export function useUpdateService() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ id, data }: { id: string; data: UpdateServicePayload }) =>
      serviceApi.update(id, data),
    onSuccess: () => {
      toast({ title: "Service updated successfully." });
      queryClient.invalidateQueries({ queryKey: queryKeys.services.all });
    },
    onError: (error) => {
      toast({
        title: "Unable to update service.",
        description: getErrorMessage(error),
        variant: "error",
      });
    },
  });
}

export function useDeleteService() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (id: string) => serviceApi.delete(id),
    onSuccess: () => {
      toast({ title: "Service deleted successfully." });
      queryClient.invalidateQueries({ queryKey: queryKeys.services.all });
    },
    onError: (error) => {
      toast({
        title: "Unable to delete service.",
        description: getErrorMessage(error),
        variant: "error",
      });
    },
  });
}

export function useRestoreService() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (id: string) => serviceApi.restore(id),
    onSuccess: () => {
      toast({ title: "Service restored successfully." });
      queryClient.invalidateQueries({ queryKey: queryKeys.services.all });
    },
    onError: (error) => {
      toast({
        title: "Unable to restore service.",
        description: getErrorMessage(error),
        variant: "error",
      });
    },
  });
}
