import { useMutation, useQueryClient } from '@tanstack/react-query';
import { api } from '../api/client';

export function useDeleteCategory() {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: async ({id}: { id: number }) => {
            const { data } = await api.delete(`api/categories/${id}`);
            return data;
        },
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['categories.'] });
        },
    });
}