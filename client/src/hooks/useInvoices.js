import {
  keepPreviousData,
  useMutation,
  useQuery,
  useQueryClient,
} from "@tanstack/react-query";
import { invoicesApi } from "@/api/invoices";
import {
  clientsKey,
  invoicesKey,
  paymentsKey,
  dashboardKey,
  reportsKey
} from "@/lib/queryKeys";

export function useInvoices(params) {
  return useQuery({
    queryKey: invoicesKey.list(params),
    queryFn: () => invoicesApi.list(params),
    placeholderData: keepPreviousData,
  });
}

export function useInvoice(id) {
  return useQuery({
    queryKey: invoicesKey.detail(id),
    queryFn: () => invoicesApi.get(id),
    enabled: Boolean(id),
  });
}

export function useInvoiceMutations() {
  const queryClient = useQueryClient();

  const invalidateRelated = (id) => {
    if (id) {
      queryClient.invalidateQueries({ queryKey: invoicesKey.detail(id) });
    }
    queryClient.invalidateQueries({ queryKey: invoicesKey.lists() });
    queryClient.invalidateQueries({ queryKey: clientsKey.all });
    queryClient.invalidateQueries({ queryKey: paymentsKey.lists() });
    queryClient.invalidateQueries({ queryKey: dashboardKey.all });
    queryClient.invalidateQueries({ queryKey: reportsKey.all });
  };

  return {
    create: useMutation({
      mutationFn: (payload) => invoicesApi.create(payload),
      onSuccess: () => invalidateRelated(),
    }),

    update: useMutation({
      mutationFn: ({ id, payload }) => invoicesApi.update(id, payload),
      onSuccess: (_, { id }) => invalidateRelated(id),
    }),

    updateStatus: useMutation({
      mutationFn: ({ id, status }) => invoicesApi.updateStatus(id, status),
      onSuccess: (_, { id }) => invalidateRelated(id),
    }),

    duplicate: useMutation({
      mutationFn: (id) => invoicesApi.duplicate(id),
      onSuccess: () => invalidateRelated(),
    }),

    remove: useMutation({
      mutationFn: (id) => invoicesApi.remove(id),
      onSuccess: (_, id) => {
        queryClient.removeQueries({ queryKey: invoicesKey.detail(id) });
        invalidateRelated();
      },
    }),
  };
}
