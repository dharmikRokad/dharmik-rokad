import { z } from "zod";

export const contactSchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, "Please enter your name (at least 2 characters).")
    .max(100, "Name is a bit too long."),
  email: z
    .string()
    .trim()
    .email("Please enter a valid email address."),
  projectType: z
    .string()
    .trim()
    .min(1, "Please pick the closest project type."),
  budget: z
    .string()
    .trim()
    .min(1, "Please select an approximate budget range."),
  timeline: z
    .string()
    .trim()
    .min(1, "Please select a target timeline."),
  message: z
    .string()
    .trim()
    .min(15, "Please share a few details (at least 15 characters).")
    .max(3000, "Message must be under 3,000 characters."),
  companyWebsite: z.string().optional(), // Honeypot
  turnstileToken: z.string().optional(),
});

export type ContactFormValues = z.infer<typeof contactSchema>;
