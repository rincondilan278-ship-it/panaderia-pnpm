import { z } from 'zod';

export const loginSchema = z.object({
  username: z.string().trim().min(3, 'Ingresa un usuario valido'),
  password: z.string().min(6, 'Minimo 6 caracteres'),
});

export type LoginFormData = z.infer<typeof loginSchema>;
