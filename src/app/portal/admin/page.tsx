import { redirect } from "next/navigation";
import { createClient, isSupabaseConfigured, roleHome, type UserRole } from "@/lib/supabase/server";
import { PortalShell } from "@/components/PortalShell";

export default async function AdminPage() {
  if (!isSupabaseConfigured()) redirect("/login");
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) redirect("/login");

  const { data: profile } = await supabase.from("profiles").select("role, full_name").eq("id", user.id).single();
  const role = (profile?.role as UserRole) || "student_parent";
  if (role !== "admin" && role !== "super_admin") redirect(roleHome(role));

  return (
    <PortalShell roleLabel="Admin" userEmail={user.email ?? ""}>
      <h1 style={{ fontSize: "2rem", marginBottom: 8 }}>Admin Dashboard</h1>
      <p style={{ color: "var(--gray)", marginBottom: 32 }}>
        Halo, {profile?.full_name || "Admin"}. Kelola operasional harian Viology Music Course.
      </p>
      <div className="grid grid-3">
        <div className="card"><div className="body"><div className="num">01</div><h3>Data Siswa &amp; Orang Tua</h3><p>Pendaftaran siswa baru, pilihan instrumen, dan program.</p></div></div>
        <div className="card"><div className="body"><div className="num">02</div><h3>Jadwal &amp; Absensi</h3><p>Atur jadwal kelas mingguan dan catatan kehadiran.</p></div></div>
        <div className="card"><div className="body"><div className="num">03</div><h3>Rapor &amp; Tagihan</h3><p>Input evaluasi semester dan status pembayaran SPP.</p></div></div>
      </div>
    </PortalShell>
  );
}
