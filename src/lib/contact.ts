import { z } from "zod";

export const contactSchema = z.object({
  name: z.string().trim().min(1, "Please enter your name.").max(100),
  email: z.email("Please enter an email address.").max(255),
  phone: z
    .string()
    .trim()
    .min(1, "Please enter a telephone number.")
    .max(30)
    .regex(/^[0-9+()\-.\s]+$/, "Please enter a telephone number."),
  subject: z.string().trim().max(200).default(""),
  message: z.string().trim().min(1, "Please enter your message.").max(5000),
  // Hidden field a person leaves empty.
  website: z.string().max(200).default(""),
});

export type ContactInput = z.input<typeof contactSchema>;
