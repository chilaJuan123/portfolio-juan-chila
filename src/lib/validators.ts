import { z } from "zod";

export const contactSchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, "El nombre debe tener al menos 2 caracteres.")
    .max(80, "El nombre no puede superar los 80 caracteres."),
  email: z
    .string()
    .trim()
    .email("Ingresa un correo electrónico válido.")
    .max(120, "El correo es demasiado largo."),
  message: z
    .string()
    .trim()
    .min(10, "El mensaje debe tener al menos 10 caracteres.")
    .max(1500, "El mensaje no puede superar los 1500 caracteres."),
  // Campo honeypot anti-bots (debe llegar vacío)
  website: z.string().max(0).optional(),
});

export type ContactInput = z.infer<typeof contactSchema>;