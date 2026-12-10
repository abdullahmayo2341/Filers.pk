import { z } from "zod";

// Shared by the form and the server; the server re-validates everything.
export const contactSchema = z.object({
  fullName: z.string().trim().min(1, "Please enter your name").max(100, "Name must be under 100 characters"),
  email: z.string().trim().email("Please enter a valid email address").max(255, "Email must be under 255 characters"),
  subject: z.string().trim().max(150, "Subject must be under 150 characters"),
  message: z.string().trim().min(1, "Please enter a message").max(2000, "Message must be under 2000 characters"),
  // Anti-abuse: hidden honeypot must stay empty; form must be open at least 3s.
  website: z.string().max(200),
  elapsedMs: z.number().int().nonnegative(),
});
export type ContactInput = z.infer<typeof contactSchema>;
export const MIN_FILL_MS = 3000;

export type ContactResult = { ok: true } | { ok: false; error: string };
