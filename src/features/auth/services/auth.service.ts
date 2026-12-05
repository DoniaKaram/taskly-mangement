import { supabase,setRememberMe } from "../../../lib/supabase/client";
import type { SignUpFormValues } from "../schemas/signUpSchema";
import type { loginFormValues } from "../schemas/loginSchema";

export async function signUp(values: SignUpFormValues) {
  const { data, error } = await supabase.auth.signUp({
    email: values.email,
    password: values.password,
    options: {
      data: {
        name: values.name,
        ...(values.jobTitle?.trim()
          ? { job_title: values.jobTitle.trim() }
          : {}),
      },
    },
  });

  if (error) {
    throw new Error(error.message);
  }

  return data;
}


export async function login(values: loginFormValues) {
  setRememberMe(values.rememberMe);

  const { data, error } = await supabase.auth.signInWithPassword({
    email: values.email,
    password: values.password,
  });

  if (error) {
    throw new Error("Invalid email or password.");
  }

  return data;
}


