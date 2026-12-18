import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { itemsKey } from "@/lib/queryKeys";
import { itemsApi } from "@/api/items";

export function useItems(filters) {
    const queryClient = useQueryClient();
    const invalidate = () =>
        queryClient.invalidateQueries({ queryKey: itemsKey.lists() });

    const listQuery = useQuery({
        queryKey: itemsKey.list(filters),
        queryFn: () => itemsApi.list(filters),
    });

    const createMutation = useMutation({
        mutationFn: (payload) => itemsApi.create(payload),
        onSuccess: invalidate,
    });

    const updateMutation = useMutation({
        mutationFn: ({ id, payload }) => itemsApi.update(id, payload),
        onSuccess: invalidate,
    });

    const deleteMutation = useMutation({
        mutationFn: (id) => itemsApi.remove(id),
        onSuccess: invalidate,
    });

    return {
        items: listQuery.data,
        isLoading: listQuery.isLoading,
        isError: listQuery.isError,
        error: listQuery.error,
        refetch: listQuery.refetch,
        create: createMutation,
        update: updateMutation,
        remove: deleteMutation,
    };
}
