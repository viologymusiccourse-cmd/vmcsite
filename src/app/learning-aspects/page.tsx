import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = { title: "Learning Aspects" };

export default function LearningAspectsPage() {
  return (
    <>
      <section className="page-hero" style={{ backgroundImage: "url('https://images.unsplash.com/photo-1513883049090-d0b7439799bf?w=1800&q=70&auto=format&fit=crop')" }}>
        <div className="container reveal">
          <div className="breadcrumb"><Link href="/">Home</Link> / <Link href="/education-system">Education System</Link> / Learning Aspects</div>
          <p className="eyebrow">Education System</p>
          <h1>Learning Aspects</h1>
          <p className="lead">Pendidikan musik lebih dari sekadar memainkan instrumen. Kami membentuk musisi yang utuh.</p>
        </div>
      </section>

      <section>
        <div className="container">
          <div className="grid grid-4">
            <div className="card reveal"><div className="body"><div className="icon">♪</div><h3>Technical Skills &amp; Instrument Mastery</h3><p>Postur, teknik jari, tone, dan kontrol instrumen yang benar sejak awal.</p></div></div>
            <div className="card reveal"><div className="body"><div className="icon">𝄞</div><h3>Music Theory &amp; Sight Reading</h3><p>Memahami bahasa musik dan membaca partitur dengan lancar.</p></div></div>
            <div className="card reveal"><div className="body"><div className="icon">◉</div><h3>Ear Training &amp; Listening</h3><p>Melatih kepekaan nada, interval, akor, dan musikalitas.</p></div></div>
            <div className="card reveal"><div className="body"><div className="icon">♩</div><h3>Rhythm &amp; Musical Accuracy</h3><p>Ketepatan tempo, ketukan, dan pola ritme.</p></div></div>
            <div className="card reveal"><div className="body"><div className="icon">★</div><h3>Performance &amp; Stage Confidence</h3><p>Pengalaman tampil di konser dan recital secara rutin.</p></div></div>
            <div className="card reveal"><div className="body"><div className="icon">✦</div><h3>Creativity &amp; Expression</h3><p>Improvisasi, interpretasi, dan ekspresi musikal pribadi.</p></div></div>
            <div className="card reveal"><div className="body"><div className="icon">❖</div><h3>Ensemble &amp; Collaboration</h3><p>Bermain bersama, mendengarkan, dan bekerja dalam tim.</p></div></div>
            <div className="card reveal"><div className="body"><div className="icon">⟳</div><h3>Discipline &amp; Personal Growth</h3><p>Konsistensi latihan yang membentuk karakter.</p></div></div>
          </div>
        </div>
      </section>

      <section className="section-img" style={{ backgroundImage: "url('https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=1800&q=70&auto=format&fit=crop')" }}>
        <div className="container reveal">
          <blockquote>Setiap pelajaran dirancang untuk menginspirasi siswa — bukan hanya menjadi musisi yang lebih baik, tetapi juga pribadi yang lebih percaya diri dan ekspresif.</blockquote>
        </div>
      </section>
    </>
  );
}
