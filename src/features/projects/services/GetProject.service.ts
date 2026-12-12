
import "server-only";

import { createClient } from "@/lib/supabase/server";

export type Project = {
  id: string;
  name: string;
  description: string | null;
  created_at: string;
};

export async function getProjects(): Promise<Project[]> {
  const supabase = await createClient();

  const { data, error } = await supabase.rpc("get_projects");

  if (error) {
    throw new Error(error.message);
  }

  return (data ?? []) as Project[];
}
