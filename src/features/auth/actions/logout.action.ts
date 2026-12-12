
"use server";

import { createClient } from "@/lib/supabase/server";

type LogoutResult =
  | { success: true }
  | { success: false; message: string };

export async function logoutAction(): Promise<LogoutResult> {
  try {
    const supabase = await createClient();

    const { error } = await supabase.auth.signOut({
      scope: "local",
    });

    if (error) {
      return {
        success: false,
        message: "Logout failed, please try again.",
      };
    }

    return { success: true };
  } catch {
    return {
      success: false,
      message: "Logout failed, please try again.",
    };
  }
}
