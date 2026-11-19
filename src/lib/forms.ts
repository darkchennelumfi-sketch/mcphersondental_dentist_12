import { z } from "zod";

const nameField = z
  .string()
  .trim()
  .min(2, "Please share your full name.")
  .max(80, "Please use 80 characters or fewer.");

const emailField = z
  .string()
  .trim()
  .min(1, "Please add your email address.")
  .email("Enter a valid email address.");

const phoneField = z
  .string()
  .trim()
  .min(7, "Please add a phone number we can reach you at.")
  .max(30, "Please use 30 characters or fewer.")
  .regex(/^[+()\d\s.\-]+$/, "Use numbers and standard phone punctuation only.");

export const contactSchema = z.object({
  fullName: nameField,
  email: emailField,
  phone: phoneField,
  message: z
    .string()
    .trim()
    .min(10, "Tell us a little about what you need.")
    .max(1200, "Please keep your message under 1,200 characters."),
});

export type ContactValues = z.infer<typeof contactSchema>;

export const appointmentSchema = z.object({
  reason: z.enum(
    ["new-patient", "cleaning-exam", "existing-treatment", "something-else"],
    { message: "Choose a reason for your visit." },
  ),
  day: z.enum(["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"], {
    message: "Choose a preferred day.",
  }),
  time: z.enum(["Morning (8-12)", "Afternoon (1-5)"], {
    message: "Choose a preferred time.",
  }),
  fullName: nameField,
  email: emailField,
  phone: phoneField,
  message: z
    .string()
    .trim()
    .max(1200, "Please keep your message under 1,200 characters.")
    .optional()
    .or(z.literal("")),
});

export type AppointmentValues = z.infer<typeof appointmentSchema>;

export const quoteRequestSchema = z.object({
  email: emailField,
});

export type QuoteRequestValues = z.infer<typeof quoteRequestSchema>;
