import type { Metadata } from "next";
import Link from "next/link";
import { waLink } from "@/lib/site";

export const metadata: Metadata = { title: "Regular Program" };

export default function RegularPage() {
  return (
    <>
      <section className="page-hero" style={{ backgroundImage: "url('https://images.unsplash.com/photo-1513883049090-d0b7439799bf?w=1800&q=70&auto=format&fit=crop')" }}>
        <div className="container reveal">
          <div className="breadcrumb"><Link href="/">Home</Link> / <Link href="/programs">Programs</Link> / Regular</div>
          <p className="eyebrow">Programs</p>
          <h1>Regular Program</h1>
          <p className="lead">Untuk semua yang ingin belajar musik dari tingkat paling dasar hingga mahir.</p>
        </div>
      </section>

      <section>
        <div className="container split reveal">
          <div>
            <div className="gold-line" />
            <h2 className="section-title">Overview</h2>
            <p className="text-lg">Program ini memadukan praktik, teori musik, dan aural awareness (ear training). Rapor diberikan setiap semester untuk memantau perkembangan setiap siswa. Konser tahunan dan ujian grade merupakan bagian wajib dari program.</p>
            <ul className="check-list">
              <li>Kelas privat 1-on-1, 30/45/60 menit per minggu</li>
              <li>Rapor perkembangan setiap semester</li>
              <li>Konser tahunan &amp; ujian grade</li>
              <li>Usia 4 tahun hingga dewasa</li>
            </ul>
          </div>
          <img src="https://images.unsplash.com/photo-1507838153414-b4b713384a76?w=1200&q=70&auto=format&fit=crop" alt="Regular program" loading="lazy" />
        </div>
      </section>

      <section className="section-dark">
        <div className="container">
          <div className="center reveal" style={{ marginBottom: 48 }}>
            <div className="gold-line" />
            <h2 className="section-title">Two Majors</h2>
            <p className="section-sub">Program reguler tersedia dalam dua jurusan.</p>
          </div>
          <div className="grid grid-2">
            <div className="card reveal">
              <div className="thumb" style={{ backgroundImage: "url('https://images.unsplash.com/photo-1465847899084-d164df4dedc6?w=1000&q=70&auto=format&fit=crop')" }} />
              <div className="body"><h3>Classical</h3><p>Bangun fondasi musikal yang kuat lewat teknik, teori musik, sight reading, dan repertoar klasik yang tak lekang waktu.</p></div>
            </div>
            <div className="card reveal">
              <div className="thumb" style={{ backgroundImage: "url('https://images.unsplash.com/photo-1516280440614-37939bbacd81?w=1000&q=70&auto=format&fit=crop')" }} />
              <div className="body"><h3>Contemporary <small style={{ fontSize: ".7em", color: "var(--gray)" }}>(Pop, Jazz, Gospel)</small></h3><p>Jelajahi musik modern: chord, improvisasi, iringan lagu, dan gaya bermain pop, jazz, serta musik gereja.</p></div>
            </div>
          </div>
        </div>
      </section>

      <section className="cta">
        <div className="container reveal">
          <h2>Ready to <span className="gold">Start?</span></h2>
          <p>Booking trial class untuk Regular Program sekarang.</p>
          <a className="btn btn-gold" href={waLink("Halo Viology Music Course, saya ingin trial class Regular Program.")} target="_blank" rel="noopener noreferrer">
            Book a Trial Class
          </a>
        </div>
      </section>
    </>
  );
}
