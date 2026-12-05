import AsyncStorage from '@react-native-async-storage/async-storage';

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
  const query = useQuery({
    queryKey: PRODUCTS_QUERY_KEY,

    queryFn: async (): Promise<{
      products: ApiProduct[];
      isOffline: boolean;
    }> => {
      try {
        const response = await api.get<ApiProduct[]>(
          '/products',
          { timeout: 8000 }
        );

        try {
          await AsyncStorage.setItem(
            'panaderia.products.cache',
            JSON.stringify(response.data)
          );
        } catch {
          console.warn('No se pudo guardar el cache');
        }

        return {
          products: response.data,
          isOffline: false,
        };
      } catch (error) {
        const cached = await AsyncStorage.getItem(
          'panaderia.products.cache'
        );

        if (cached !== null) {
          const products: ApiProduct[] = JSON.parse(cached);

          return {
            products,
            isOffline: true,
          };
        }

        throw error;
      }
    },

    networkMode: 'always',
    staleTime: 30000,
    retry: 1,
  });

  return {
    ...query,
    data: query.data?.products,
    isOffline: query.data?.isOffline ?? false,
  };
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
