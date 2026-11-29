import { z } from "zod";

export const shippingSchema = z.object({
  name: z.string().trim().min(2, "Please enter your full name"),
  email: z.string().trim().email("Enter a valid email address"),
  phone: z
    .string()
    .trim()
    .min(7, "Enter a valid phone number")
    .regex(/^[0-9+\-().\s]+$/, "Enter a valid phone number"),
  address: z.string().trim().min(5, "Enter your street address"),
  city: z.string().trim().min(2, "Enter your city"),
  country: z.string().trim().min(2, "Enter your country"),
  postalCode: z.string().trim().min(3, "Enter your postal code"),
});

export type ShippingFormValues = z.infer<typeof shippingSchema>;
