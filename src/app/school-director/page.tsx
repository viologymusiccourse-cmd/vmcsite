import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = { title: "School Director" };

export default function SchoolDirectorPage() {
  return (
    <>
      <section className="page-hero" style={{ backgroundImage: "url('https://images.unsplash.com/photo-1507838153414-b4b713384a76?w=1800&q=70&auto=format&fit=crop')" }}>
        <div className="container reveal">
          <div className="breadcrumb"><Link href="/">Home</Link> / <Link href="/about-us">About Us</Link> / School Director</div>
          <p className="eyebrow">About Us</p>
          <h1>School Director</h1>
        </div>
      </section>

      <section>
        <div className="container split reveal" style={{ alignItems: "start" }}>
          <img className="director-photo" src="/assets/img/director.jpg" alt="Mari Valisa — School Director" loading="lazy" />
          <div className="prose">
            <div className="gold-line" />
            <h2 className="section-title">Mari Valisa</h2>
            <p className="gold" style={{ marginBottom: 22 }}>Founder &amp; School Director</p>
            <p className="text-lg">Mari Valisa adalah pendiri sekaligus School Director dari Viology Music Course. Dengan dedikasi tinggi terhadap pendidikan musik, beliau merancang kurikulum yang memadukan penguasaan teknik, musikalitas, dan pembentukan karakter.</p>
            <p className="text-lg">Di bawah bimbingan beliau, Viology Music Course hadir dengan semangat <em>“Good music shapes hearts &amp; minds”</em> — membimbing siswa dari berbagai usia untuk mencintai musik dan meraih pencapaian terbaiknya.</p>
            <h3>Focus &amp; Commitment</h3>
            <ul className="check-list">
              <li>Pengembangan kurikulum musik yang terstruktur dan menyenangkan</li>
              <li>Pembinaan teknik instrumen, teori musik, dan musikalitas</li>
              <li>Pendampingan konser, recital, dan persiapan ujian musik</li>
              <li>Membangun kepercayaan diri serta karakter siswa lewat musik</li>
            </ul>
          </div>
        </div>
      </section>

      <section className="section-img" style={{ backgroundImage: "url('https://images.unsplash.com/photo-1465847899084-d164df4dedc6?w=1800&q=70&auto=format&fit=crop')" }}>
        <div className="container reveal">
          <blockquote>
            “Good music shapes hearts &amp; minds — mengajar musik bukan hanya mengajar nada, tetapi menumbuhkan jiwa yang percaya diri dan penuh rasa.”
            <cite>— Mari Valisa, School Director</cite>
          </blockquote>
        </div>
      </section>
    </>
  );
}
