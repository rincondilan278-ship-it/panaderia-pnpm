import { z } from 'zod';

export const categories = [
  'Panadería',
  'Pastelería',
  'Bebidas',
  'Repostería',
] as const;

export const emojis = [
  '🍞',
  '🥐',
  '🥖',
  '🧀',
  '🍰',
  '🍩',
  '🍪',
  '☕',
] as const;

export const itemSchema = z.object({
  name: z
    .string()
    .trim()
    .min(3, 'El nombre debe tener mínimo 3 caracteres.')
    .max(80, 'El nombre no puede superar 80 caracteres.'),

  description: z
    .string()
    .trim()
    .min(10, 'La descripción debe tener mínimo 10 caracteres.')
    .max(300, 'La descripción no puede superar 300 caracteres.'),

  price: z
    .string()
    .trim()
    .min(1, 'El precio es obligatorio.')
    .pipe(
      z.coerce
        .number<string>({
          error: 'Ingresa un precio válido.',
        })
        .int('El precio debe ser un número entero.')
        .positive('El precio debe ser mayor a cero.')
    ),

  stock: z
    .string()
    .trim()
    .min(1, 'El inventario es obligatorio.')
    .pipe(
      z.coerce
        .number<string>({
          error: 'Ingresa una cantidad válida.',
        })
        .int('El inventario debe ser un número entero.')
        .min(0, 'El inventario no puede ser negativo.')
    ),

  category: z.enum(categories, {
    error: 'Selecciona una categoría válida.',
  }),

  emoji: z.enum(emojis, {
    error: 'Selecciona un ícono válido.',
  }),
});

export type ItemFormInput = z.input<typeof itemSchema>;

export type ItemFormData = z.infer<typeof itemSchema>;

export const defaultFormValues: ItemFormInput = {
  name: '',
  description: '',
  price: '',
  stock: '',
  category: 'Panadería',
  emoji: '🍞',
};