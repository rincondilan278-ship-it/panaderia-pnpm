export type ProductCategory =
  | 'Panadería'
  | 'Pastelería'
  | 'Bebidas'
  | 'Repostería';

export interface ApiProduct {
  id: string;
  name: string;
  description: string;
  price: number;
  category: ProductCategory;
  stock: number;
  available: boolean;
  emoji: string;
  createdAt?: string;
}

export type CreateProductInput = Omit<
  ApiProduct,
  'id' | 'createdAt'
>;

export type UpdateProductInput = CreateProductInput;

export interface UpdateProductParams {
  id: string;
  product: UpdateProductInput;
}

// Tipos solicitados en la arquitectura del profesor
export type Item = ApiProduct;
export type CreateItemPayload = CreateProductInput;
export type UpdateItemPayload = UpdateProductInput;