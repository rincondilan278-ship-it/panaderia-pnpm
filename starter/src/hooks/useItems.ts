import {
  useQuery,
  useMutation,
  useQueryClient,
} from '@tanstack/react-query';

import { api } from '../services/api';

import type {
  ApiProduct,
  CreateProductInput,
  UpdateProductParams,
} from '../types';

export const PRODUCTS_QUERY_KEY = ['products'] as const;

// ======================================
// CONSULTAR TODOS LOS PRODUCTOS
// ======================================

export function useItems() {
  return useQuery({
    queryKey: PRODUCTS_QUERY_KEY,

    queryFn: async (): Promise<ApiProduct[]> => {
      const response = await api.get<ApiProduct[]>(
        '/products'
      );

      return response.data;
    },

    staleTime: 30000,
    retry: 1,
  });
}

// ======================================
// CONSULTAR UN PRODUCTO POR ID
// ======================================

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

// ======================================
// CREAR UN PRODUCTO
// ======================================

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

// ======================================
// ACTUALIZAR UN PRODUCTO
// ======================================

export function useUpdateItem() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({
      id,
      product,
    }: UpdateProductParams): Promise<ApiProduct> => {
      const response = await api.put<ApiProduct>(
        `/products/${id}`,
        product
      );

      return response.data;
    },

    onSuccess: async (updatedProduct) => {
      queryClient.setQueryData(
        [...PRODUCTS_QUERY_KEY, updatedProduct.id],
        updatedProduct
      );

      await queryClient.invalidateQueries({
        queryKey: PRODUCTS_QUERY_KEY,
      });
    },
  });
}