import { useQuery } from '@tanstack/react-query';
import { api } from '../services/api';
import type { ApiProduct } from '../types';

export const PRODUCTS_QUERY_KEY = ['products'] as const;

export function useItems() {
  return useQuery({
    queryKey: PRODUCTS_QUERY_KEY,

    queryFn: async (): Promise<ApiProduct[]> => {
      const response = await api.get<ApiProduct[]>('/products');

      return response.data;
    },

    staleTime: 30000,
    retry: 1,
  });
}