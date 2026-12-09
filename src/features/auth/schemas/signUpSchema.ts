import { z } from "zod";

export const signUpSchema = z
  .object({
    name: z
      .string()
      .trim()
      .min(2, "Name must be at least 2 characters long")
      .max(50, "Name must be at most 50 characters long")
      .regex(
        /^[\p{L}\p{M}]+(?:[ .'-][\p{L}\p{M}]+)*$/u,
        "Name can only contain letters, spaces, hyphens, apostrophes, and dots",
      ),

    email: z
      .string()
      .trim()
      .min(1, "Email is required")
      .email("Invalid email address"),

    password: z
      .string()
      .min(8, "Password must be at least 8 characters long")
      .max(64, "Password must be at most 64 characters long")
      .regex(/^\S+$/, "Password must not contain spaces")
      .regex(/[A-Z]/, "Must contain an uppercase letter")
      .regex(/[a-z]/, "Must contain a lowercase letter")
      .regex(/[0-9]/, "Must contain a number")
      .regex(/[^A-Za-z0-9\s]/, "Must contain a special character"),

    confirmPassword: z.string().min(1, "Please confirm your password"),

    jobTitle: z
      .string()
      .max(100, "Job title must be at most 100 characters long")
      .optional(),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: "Passwords do not match",
    path: ["confirmPassword"],
  });

export type SignUpFormValues = z.infer<typeof signUpSchema>;
