import { useQuery } from "@tanstack/react-query"
import { api } from "../api/client"
import type { Transaction } from "../types/index"

export function useTransactions(month: string){
    return useQuery({
        queryKey: ['transactions', month],

        queryFn: async () =>{
            const { data } = await api.get<Transaction[]>("/api/transactions", { params: {month}} )
            return data;
        }
    })
}