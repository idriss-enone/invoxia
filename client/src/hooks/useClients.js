import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { clientApi } from "@/api/clients";
import { clientsKey } from "@/lib/queryKeys";

export function useClients(filters) {
  return useQuery({
    queryKey: clientsKey.list(filters),
    queryFn: () => clientApi.list(filters),
  });
}

export function useClient(id) {
  return useQuery({
    queryKey: clientsKey.detail(id),
    queryFn: () => clientApi.get(id),
    enabled: Boolean(id),
  });
}

export function useCreateClient() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (payload) => clientApi.create(payload),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: clientsKey.lists() });
      queryClient.invalidateQueries({ queryKey: ["dashboard"] });
    },
  });
}

export function useUpdateClient() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({ id, payload }) => clientApi.update(id, payload),
    onSuccess: (_, { id }) => {
      queryClient.invalidateQueries({ queryKey: clientsKey.detail(id) });
      queryClient.invalidateQueries({ queryKey: clientsKey.lists() });
    },
  });
}

export function useDeleteClient() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (id) => clientApi.remove(id),
    onSuccess: (_, id) => {
      queryClient.removeQueries({ queryKey: clientsKey.detail(id) });
      queryClient.invalidateQueries({ queryKey: clientsKey.lists() });
      queryClient.invalidateQueries({ queryKey: ["dashboard"] })
      queryClient.invalidateQueries({ queryKey: ["invoices"] })
    },
  });
}
