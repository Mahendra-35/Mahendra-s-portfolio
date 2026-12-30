import { z } from "zod";

export const contactSchema = z.object({
  name: z.string().trim().min(2, "Please enter your name.").max(100, "Name is too long."),
  email: z
    .string()
    .trim()
    .max(255, "Email is too long.")
    .pipe(z.email("Please enter a valid email address.")),
  message: z
    .string()
    .trim()
    .min(10, "Please write at least 10 characters.")
    .max(2000, "Please keep it under 2000 characters."),
  /** Hidden honeypot: people leave it empty. */
  trap: z.string().max(200),
});

export type ContactInput = z.infer<typeof contactSchema>;
