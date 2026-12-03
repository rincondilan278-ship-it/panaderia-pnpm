import {
  useMutation,
  useQueryClient,
} from '@tanstack/react-query';

import { api } from '../services/api';

import type {
  ApiProduct,
  CreateProductInput,
} from '../types';

import { PRODUCTS_QUERY_KEY } from './useItems';

export function useCreateItem() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (
      product: CreateProductInput
    ): Promise<ApiProduct> => {
      const response = await api.post<ApiProduct>(
        '/products',
        product
      );

      return response.data;
    },

    onSuccess: async () => {
      await queryClient.invalidateQueries({
        queryKey: PRODUCTS_QUERY_KEY,
      });
    },
  });
}