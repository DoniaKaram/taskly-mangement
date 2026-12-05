
import { supabase } from "../../../lib/supabase/client";

export type AuthenticatedUser = {
  id: string;
  name: string;
  jobTitle: string;
  email: string;
};

export async function getAuthenticatedUser(): Promise<AuthenticatedUser> {
  const { data, error } = await supabase.auth.getUser();

  if (error) {
    throw error;
  }

  if (!data.user) {
    throw new Error("No authenticated user found.");
  }

  const user = data.user;

  return {
    id: user.id,
    name:
      typeof user.user_metadata?.name === "string"
        ? user.user_metadata.name
        : "",
    jobTitle:
      typeof user.user_metadata?.job_title === "string"
        ? user.user_metadata.job_title
        : "",
    email: user.email ?? "",
  };
}
