import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = { title: "Grading System" };

export default function GradingSystemPage() {
  return (
    <>
      <section className="page-hero" style={{ backgroundImage: "url('https://images.unsplash.com/photo-1514119412350-e174d90d280e?w=1800&q=70&auto=format&fit=crop')" }}>
        <div className="container reveal">
          <div className="breadcrumb"><Link href="/">Home</Link> / <Link href="/education-system">Education System</Link> / Grading System</div>
          <p className="eyebrow">Education System</p>
          <h1>Grading System</h1>
          <p className="lead">Peta jalan terstruktur untuk perkembangan musikal — setiap level membangun fondasi untuk level berikutnya.</p>
        </div>
      </section>

      <section>
        <div className="container" style={{ maxWidth: 960 }}>
          <div className="levels">
            <div className="level reveal"><div className="tag">Pre-Grade</div><div><h3>Foundation</h3><p>Pengenalan instrumen, membaca not dasar, ritme sederhana, dan lagu-lagu pendek.</p></div></div>
            <div className="level reveal"><div className="tag">Grade 1–2</div><div><h3>Elementary</h3><p>Tangga nada dasar, teknik awal, repertoar sederhana, dan dasar teori musik.</p></div></div>
            <div className="level reveal"><div className="tag">Grade 3–5</div><div><h3>Intermediate</h3><p>Teknik berkembang, dinamika &amp; artikulasi, sight reading, dan ear training lebih dalam.</p></div></div>
            <div className="level reveal"><div className="tag">Grade 6–8</div><div><h3>Advanced</h3><p>Repertoar menantang, interpretasi musikal, dan persiapan sertifikasi internasional.</p></div></div>
            <div className="level reveal"><div className="tag">Diploma</div><div><h3>Professional</h3><p>Persiapan kuliah musik, karier mengajar, atau musisi profesional.</p></div></div>
          </div>
        </div>
      </section>

      <section className="section-dark">
        <div className="container">
          <div className="center reveal" style={{ marginBottom: 48 }}>
            <div className="gold-line" />
            <h2 className="section-title">How Students Are Assessed</h2>
          </div>
          <div className="grid grid-4">
            <div className="card reveal"><div className="body"><h3>Practical Performance</h3><p>Memainkan repertoar pilihan sesuai level.</p></div></div>
            <div className="card reveal"><div className="body"><h3>Technical Exercises</h3><p>Scales, arpeggio, dan etude.</p></div></div>
            <div className="card reveal"><div className="body"><h3>Theory &amp; Aural</h3><p>Teori musik dan tes pendengaran.</p></div></div>
            <div className="card reveal"><div className="body"><h3>Overall Development</h3><p>Musikalitas, sikap, dan konsistensi.</p></div></div>
          </div>
        </div>
      </section>
    </>
  );
}
