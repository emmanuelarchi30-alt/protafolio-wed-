import { z } from 'zod';

export const contactSchema = z.object({
  name: z.string().min(2, 'El nombre debe tener al menos 2 caracteres').max(100, 'Nombre demasiado largo'),
  email: z.string().email('Debe ser un correo electrónico válido'),
  subject: z.string().max(150, 'El asunto es demasiado largo').optional(),
  message: z.string().min(10, 'El mensaje debe tener al menos 10 caracteres').max(2000, 'El mensaje no puede exceder 2000 caracteres'),
  consent: z.boolean().refine((val) => val === true, {
    message: 'Debes aceptar los términos para enviar el mensaje',
  }),
});

export type ContactInput = z.infer<typeof contactSchema>;
