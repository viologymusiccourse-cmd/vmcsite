import { redirect } from "next/navigation";
import { createClient, isSupabaseConfigured, roleHome, type UserRole } from "@/lib/supabase/server";
import { PortalShell } from "@/components/PortalShell";

export default async function SuperAdminPage() {
  if (!isSupabaseConfigured()) redirect("/login");
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) redirect("/login");

  const { data: profile } = await supabase.from("profiles").select("role, full_name").eq("id", user.id).single();
  const role = (profile?.role as UserRole) || "student_parent";
  if (role !== "super_admin") redirect(roleHome(role));

  return (
    <PortalShell roleLabel="Super Admin" userEmail={user.email ?? ""}>
      <h1 style={{ fontSize: "2rem", marginBottom: 8 }}>Super Admin Dashboard</h1>
      <p style={{ color: "var(--gray)", marginBottom: 32 }}>
        Halo, {profile?.full_name || "Super Admin"}. Kelola seluruh sistem Viology Music Course dari sini.
      </p>
      <div className="grid grid-3">
        <div className="card"><div className="body"><div className="num">01</div><h3>Manajemen Role &amp; Akun</h3><p>Tambah akun Admin, Guru, dan Student/Parent serta atur hak akses.</p></div></div>
        <div className="card"><div className="body"><div className="num">02</div><h3>Konten Website</h3><p>Kelola profil cabang, program kursus, dan informasi pengajar.</p></div></div>
        <div className="card"><div className="body"><div className="num">03</div><h3>Laporan &amp; Keuangan</h3><p>Ringkasan pendaftaran siswa, absensi, dan pembayaran SPP.</p></div></div>
      </div>
    </PortalShell>
  );
}
