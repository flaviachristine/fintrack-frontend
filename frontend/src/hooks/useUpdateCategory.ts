import { useMutation, useQueryClient } from '@tanstack/react-query';
import { api } from '../api/client';
import type { CategoryRequest } from '../types';

export function useUpdateCategory() {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: async ({id, dado}: { id: number; dado: CategoryRequest }) => {
            const { data } = await api.put(`api/categories/${id}`, dado);
            return data;
        },
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['categories'] });
            queryClient.invalidateQueries({ queryKey: ['transactions'] });
        },
    });
}