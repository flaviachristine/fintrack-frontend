import { useQuery } from "@tanstack/react-query"
import { api } from "../api/client"
import type { MonthlySummary } from "../types/index"


export function useMonthlySummary(year: number) {           
  return useQuery({
    queryKey: ['dashboard', 'summary', year],          
    queryFn: async () => {
      const { data } = await api.get<MonthlySummary[]>('/api/dashboard/monthly', {
        params: { year },
      });
      return data;
    },
  });
}