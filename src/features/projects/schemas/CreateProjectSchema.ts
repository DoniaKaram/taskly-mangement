import { z } from "zod";
export const createSchema = z.object({
  title: z
    .string()
    .trim()
    .min(3, "Title must be at least 3 characters long")
    .max(100, "Title must be at most 100 characters long"),
  description: z.string().max(500, "Description must be at most 500 characters long").optional(),
});

export type CreateProjectFormValues = z.infer<typeof createSchema>;