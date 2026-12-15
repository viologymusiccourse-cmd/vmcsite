import { redirect } from "next/navigation";
import { createClient, isSupabaseConfigured, roleHome, type UserRole } from "@/lib/supabase/server";

export default async function PortalIndexPage() {
  if (!isSupabaseConfigured()) {
    redirect("/login");
  }
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    redirect("/login");
  }

  const { data: profile } = await supabase
    .from("profiles")
    .select("role")
    .eq("id", user.id)
    .single();

  const role = (profile?.role as UserRole) || "student_parent";
  redirect(roleHome(role));
}
