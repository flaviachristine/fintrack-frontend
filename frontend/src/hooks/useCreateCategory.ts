import { useMutation, useQueryClient } from '@tanstack/react-query';
import { api } from '../api/client';
import type { CategoryRequest } from '../types';

export function useCreateCategory() {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: async (newCategory: CategoryRequest) => {
            const { data } = await api.post('/api/categories', newCategory);
            return data;
        },
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['categories'] });
        },
    });
}