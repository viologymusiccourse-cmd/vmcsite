import { redirect } from "next/navigation";
import { createClient, isSupabaseConfigured } from "@/lib/supabase/server";
import { PortalShell } from "@/components/PortalShell";

export default async function StudentPortalPage() {
  if (!isSupabaseConfigured()) redirect("/login");
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) redirect("/login");

  const { data: profile } = await supabase.from("profiles").select("full_name").eq("id", user.id).single();

  return (
    <PortalShell roleLabel="Student / Parent" userEmail={user.email ?? ""}>
      <h1 style={{ fontSize: "2rem", marginBottom: 8 }}>Student &amp; Parent Portal</h1>
      <p style={{ color: "var(--gray)", marginBottom: 32 }}>
        Selamat datang, {profile?.full_name || user.email}. Pantau jadwal dan perkembangan belajar musik di sini.
      </p>
      <div className="grid grid-3">
        <div className="card"><div className="body"><div className="num">01</div><h3>Jadwal Kelas</h3><p>Lihat hari, jam, ruang, dan guru pengajar minggu ini.</p></div></div>
        <div className="card"><div className="body"><div className="num">02</div><h3>Absensi &amp; Rapor</h3><p>Riwayat kehadiran serta catatan perkembangan dari guru.</p></div></div>
        <div className="card"><div className="body"><div className="num">03</div><h3>Info Pembayaran</h3><p>Status tagihan SPP bulanan dan riwayat pembayaran.</p></div></div>
      </div>
    </PortalShell>
  );
}
