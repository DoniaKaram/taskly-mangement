"use server";

import { createClient } from "../../../lib/supabase/server";
import { signUpSchema } from "../schemas/signUpSchema";

type SignUpResult = { success: true } | { success: false; message: string };

export async function signUpAction(values: unknown): Promise<SignUpResult> {
  const validation = signUpSchema.safeParse(values);

  if (!validation.success) {
    return {
      success: false,
      message: "Please check your information and try again.",
    };
  }

  const { name, email, password, jobTitle } = validation.data;

  try {
    const supabase = await createClient();

    const { error } = await supabase.auth.signUp({
      email,
      password,
      options: {
        data: {
          name,
          ...(jobTitle?.trim() ? { job_title: jobTitle.trim() } : {}),
        },
      },
    });

    if (error) {
      return {
        success: false,
        message: error.message,
      };
    }

    return { success: true };
  } catch {
    return {
      success: false,
      message: "Something went wrong. Please try again.",
    };
  }
}
