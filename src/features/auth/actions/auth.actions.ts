"use server";

import { createClient } from "../../../lib/supabase/server";
import { loginSchema } from "../schemas/loginSchema";
import { cookies } from "next/headers";

type LoginResult = { success: true } | { success: false; message: string };

export async function loginAction(values: unknown): Promise<LoginResult> {
  const validation = loginSchema.safeParse(values);

  if (!validation.success) {
    return {
      success: false,
      message: "Please check your email and password.",
    };
  }

  const { email, password, rememberMe } = validation.data;

  try {
    const supabase = await createClient({ rememberMe });

    const { error } = await supabase.auth.signInWithPassword({
      email,
      password,
    });

    if (error) {
      return {
        success: false,
        message: "Invalid email or password.",
      };
    }
    const cookieStore = await cookies();

    cookieStore.set("taskly-remember-me", String(rememberMe), {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      path: "/",
      ...(rememberMe ? { maxAge: 30 * 24 * 60 * 60 } : {}),
    });
    return { success: true };
  } catch {
    return {
      success: false,
      message: "Something went wrong. Please try again.",
    };
  }
}
