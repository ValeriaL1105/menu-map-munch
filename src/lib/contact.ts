import { z } from "zod";

const safeText = (max: number, required: string) => z.string().trim()
  .min(1, required).max(max, `Máximo ${max} caracteres.`)
  .refine(value => !/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/u.test(value), "Elimina los caracteres no válidos.");

export const contactSchema = z.object({
  name: safeText(100, "Escribe tu nombre."),
  email: z.string().trim().min(1, "Escribe tu correo.").max(255, "Máximo 255 caracteres.").email("Escribe un correo válido."),
  message: safeText(1000, "Escribe tu mensaje."),
}).strict();

export type ContactData = z.infer<typeof contactSchema>;