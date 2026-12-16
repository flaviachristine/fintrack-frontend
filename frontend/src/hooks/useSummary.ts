import { useQuery } from "@tanstack/react-query"
import { api } from "../api/client"
import type { Summary } from "../types/index"


export function useSummary(month: string) {             
  return useQuery({
    queryKey: ['dashboard', 'summary', month],    
    queryFn: async () => {
      const { data } = await api.get<Summary>('/api/dashboard', {
        params: { month },                          
      });
      return data;
    },
  });
}
