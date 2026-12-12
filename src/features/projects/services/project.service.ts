
import "server-only";

import { createClient } from "@/lib/supabase/server";

type CreateProjectInput = {
  title: string;
  description?: string;
};

export async function createProject({
  title,
  description,
}: CreateProjectInput) {
  const supabase = await createClient();

  const { error } = await supabase.from("projects").insert({
    name: title,
    description,
  });

  if (error) {
    throw new Error(error.message);
  }
}
