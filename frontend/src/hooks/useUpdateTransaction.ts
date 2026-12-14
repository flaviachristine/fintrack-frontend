import { useMutation, useQueryClient } from '@tanstack/react-query';
import { api } from '../api/client';
import type { TransactionRequest } from '../types';

export function UpdateTransaction() {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: async ({id, dado}: { id: number; dado: TransactionRequest }) => {
            const { data } = await api.put(`api/transactions/${id}`, dado);
            return data;
        },
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['transactions'] });
        },
    });
}