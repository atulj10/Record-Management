import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";

import { getErrorMessage } from "@/api/axios";
import { organizationApi } from "@/api/organization.api";
import { queryKeys } from "@/constants";
import { toast } from "@/components/ui/toast";
import type { UpdateOrganizationPayload } from "@/types";

export function useOrganization() {
  return useQuery({
    queryKey: queryKeys.organization.all,
    queryFn: () => organizationApi.get(),
  });
}

export function useUpdateOrganization() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (payload: UpdateOrganizationPayload) =>
      organizationApi.update(payload),
    onSuccess: () => {
      toast({ title: "Organization updated successfully." });
      queryClient.invalidateQueries({ queryKey: queryKeys.organization.all });
      queryClient.invalidateQueries({ queryKey: queryKeys.auth.me });
    },
    onError: (error) => {
      toast({
        title: "Unable to update organization.",
        description: getErrorMessage(error),
        variant: "error",
      });
    },
  });
}
