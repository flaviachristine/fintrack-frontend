import { useMutation, useQueryClient } from '@tanstack/react-query';
import { api } from '../api/client';
import type { TransactionRequest } from '../types';

export function useCreateTransaction() {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: async (newTransaction: TransactionRequest) => {
            const { data } = await api.post('api/transactions', newTransaction);
            return data;
        },
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['transactions'] });
        },
    });
}