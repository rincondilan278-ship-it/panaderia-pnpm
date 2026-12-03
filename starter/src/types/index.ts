export type ProductCategory =
  | 'Panadería'
  | 'Pastelería'
  | 'Bebidas'
  | 'Repostería';

export interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  category: ProductCategory;
  available: boolean;
  emoji: string;
}