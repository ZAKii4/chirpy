import { z } from "zod";

export const ContactSchema = z.object({
  email: z.email("Email invalide"),
  message: z.string().trim().min(10, "Au moins 10 caractères"),
  newsletter: z.boolean().default(false),
});

// Type des données validées, déduit du schéma
export type Contact = z.infer<typeof ContactSchema>;

// Type de ce qu'on peut passer au schéma (newsletter optionnel)
export type ContactInput = z.input<typeof ContactSchema>;
