import { createServerClient } from "@supabase/ssr";
import { cookies } from "next/headers";

export type UserRole = "super_admin" | "admin" | "student_parent";

export function isSupabaseConfigured() {
  return Boolean(
    process.env.NEXT_PUBLIC_SUPABASE_URL &&
      process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY
  );
}

export async function createClient() {
  const cookieStore = await cookies();

  return createServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
    {
      cookies: {
        getAll() {
          return cookieStore.getAll();
        },
        setAll(cookiesToSet: { name: string; value: string; options?: Record<string, unknown> }[]) {
          try {
            cookiesToSet.forEach(({ name, value, options }) =>
              cookieStore.set(name, value, options)
            );
          } catch {
            // Safe to ignore in Server Components when called during render
          }
        },
      },
    }
  );
}

export function roleHome(role: UserRole) {
  if (role === "super_admin") return "/portal/super-admin";
  if (role === "admin") return "/portal/admin";
  return "/portal/student";
}
