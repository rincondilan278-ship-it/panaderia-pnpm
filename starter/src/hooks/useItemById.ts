import { useQuery } from '@tanstack/react-query';

import { api } from '../services/api';
import type { ApiProduct } from '../types';
import { PRODUCTS_QUERY_KEY } from './useItems';

export function useItemById(productId: string) {
  return useQuery({
    queryKey: [...PRODUCTS_QUERY_KEY, productId],

    queryFn: async (): Promise<ApiProduct> => {
      const response = await api.get<ApiProduct>(
        `/products/${productId}`
      );

      return response.data;
    },

    enabled: Boolean(productId),
    staleTime: 30000,
    retry: 1,
  });
}