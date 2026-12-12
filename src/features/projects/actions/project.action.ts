
"use server";

import { createSchema } from "../schemas/CreateProjectSchema";
import type { CreateProjectFormValues } from "../schemas/CreateProjectSchema";
import { createProject } from "../services/project.service";

type CreateProjectResult =
  | { success: true }
  | { success: false; message: string };

export async function createProjectAction(
  values: CreateProjectFormValues,
): Promise<CreateProjectResult> {
  const validation = createSchema.safeParse(values);

  if (!validation.success) {
    return {
      success: false,
      message: "Please check the entered project information.",
    };
  }

  try {
    await createProject(validation.data);

    return { success: true };
  } catch (error) {
    return {
      success: false,
      message:
        error instanceof Error
          ? error.message
          : "Failed To Add New Project, Try Again Later.",
    };
  }
}
