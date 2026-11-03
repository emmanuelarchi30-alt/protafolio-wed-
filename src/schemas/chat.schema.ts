import { z } from 'zod';

export const chatMessageSchema = z.object({
  message: z.string().min(1, 'El mensaje no puede estar vacío').max(1000, 'El mensaje no puede superar 1000 caracteres'),
  visitorId: z.string().min(4, 'ID de visitante inválido'),
  consentGiven: z.boolean().default(false),
  history: z
    .array(
      z.object({
        role: z.enum(['user', 'assistant', 'system']),
        content: z.string().max(2000),
      })
    )
    .optional()
    .default([]),
});

export type ChatMessageInput = z.infer<typeof chatMessageSchema>;
