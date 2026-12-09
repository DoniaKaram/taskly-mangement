import { createServerClient } from "@supabase/ssr";
import { cookies } from "next/headers";

type ClientOptions = {
  rememberMe?: boolean;
};

const ONE_MONTH = 30 * 24 * 60 * 60;

export async function createClient({ rememberMe = false }: ClientOptions = {}) {
  const cookieStore = await cookies();

  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const supabaseKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

  if (!supabaseUrl || !supabaseKey) {
    throw new Error("Missing Supabase environment variables.");
  }

  return createServerClient(supabaseUrl, supabaseKey, {
    cookieOptions: {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      path: "/",
      ...(rememberMe ? { maxAge: ONE_MONTH } : {}),
    },
    cookies: {
      getAll() {
        return cookieStore.getAll();
      },
      setAll(cookiesToSet) {
        try {
          cookiesToSet.forEach(({ name, value, options }) => {
            cookieStore.set(name, value, options);
          });
        } catch {
          // The Proxy handles cookie updates during server rendering.
        }
      },
    },
  });
}
