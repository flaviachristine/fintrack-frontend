import { useQuery } from "@tanstack/react-query"
import { api } from "../api/client"
import type { CategorySummary } from "../types/index"


export function useCategorySummary(month: string) {             
  return useQuery({
    queryKey: ['dashboard', 'categorySummary', month],        
    queryFn: async () => {
      const { data } = await api.get<CategorySummary[]>('/api/dashboard/categories', {
        params: { month },
      });
      return data;
    },
  });
}