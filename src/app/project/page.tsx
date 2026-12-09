import { redirect } from "next/navigation";
import { createClient } from "../../lib/supabase/server";
import AuthenticatedLayout from "../../components/layout/AutnticatedLayout";

export default async function ProjectLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const supabase = await createClient();
  const { data, error } = await supabase.auth.getClaims();
  if (error || !data?.claims) {
    redirect("/login");
  }

  return <AuthenticatedLayout>{children}</AuthenticatedLayout>;
}
