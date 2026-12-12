import { useQuery } from "@tanstack/react-query"
import { api } from "../api/client"
import type { Category } from "../types/index"


export function useCategories() {
  return useQuery({
    queryKey: ['categories'],

    queryFn: async () => {
        const { data } = await api.get<Category[]>("api/categories")
        return data;
    },
  });
}