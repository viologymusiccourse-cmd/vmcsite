import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = { title: "Education System" };

export default function EducationSystemPage() {
  return (
    <>
      <section className="page-hero" style={{ backgroundImage: "url('https://images.unsplash.com/photo-1507838153414-b4b713384a76?w=1800&q=70&auto=format&fit=crop')" }}>
        <div className="container reveal">
          <div className="breadcrumb"><Link href="/">Home</Link> / Education System</div>
          <p className="eyebrow">Education System</p>
          <h1>A Structured Musical Journey</h1>
          <p className="lead">Standar internasional berpadu dengan bimbingan personal, agar setiap siswa berkembang secara teknis dan artistik sesuai ritmenya sendiri.</p>
        </div>
      </section>

      <section>
        <div className="container split reveal">
          <div>
            <div className="gold-line" />
            <h2 className="section-title">Learning Aspects</h2>
            <p className="text-lg">Pendidikan musik lebih dari sekadar memainkan instrumen. Kurikulum kami membentuk musisi yang utuh lewat pendekatan seimbang.</p>
            <ul className="check-list cols-2">
              <li>Technical Skills</li><li>Music Theory</li><li>Ear Training</li><li>Rhythm</li>
              <li>Performance</li><li>Creativity</li><li>Ensemble</li><li>Discipline</li>
            </ul>
            <Link href="/learning-aspects" className="link-more">Learn More →</Link>
          </div>
          <img src="https://images.unsplash.com/photo-1513883049090-d0b7439799bf?w=1200&q=70&auto=format&fit=crop" alt="Learning aspects" loading="lazy" />
        </div>
      </section>

      <section className="section-dark">
        <div className="container split reverse reveal">
          <div>
            <div className="gold-line" />
            <h2 className="section-title">Grading System</h2>
            <p className="text-lg">Peta jalan perkembangan musikal yang jelas — dari Pre-Grade hingga Diploma. Siswa dinilai lewat performa praktik, latihan teknik, teori musik, ear training, dan perkembangan musikal secara keseluruhan.</p>
            <Link href="/grading-system" className="link-more">Learn More →</Link>
          </div>
          <img src="https://images.unsplash.com/photo-1514119412350-e174d90d280e?w=1200&q=70&auto=format&fit=crop" alt="Grading system" loading="lazy" />
        </div>
      </section>

      <section>
        <div className="container">
          <div className="center reveal" style={{ marginBottom: 50 }}>
            <div className="gold-line" />
            <h2 className="section-title">How We Teach</h2>
          </div>
          <div className="grid grid-4">
            <div className="card reveal"><div className="body"><div className="num">01</div><h3>Assessment</h3><p>Trial class &amp; placement untuk mengetahui level awal siswa.</p></div></div>
            <div className="card reveal"><div className="body"><div className="num">02</div><h3>Private Lesson</h3><p>Kelas privat mingguan dengan guru yang sesuai.</p></div></div>
            <div className="card reveal"><div className="body"><div className="num">03</div><h3>Report Card</h3><p>Rapor tiap semester untuk memantau perkembangan.</p></div></div>
            <div className="card reveal"><div className="body"><div className="num">04</div><h3>Concert &amp; Exam</h3><p>Konser tahunan dan ujian grade sebagai pencapaian.</p></div></div>
          </div>
        </div>
      </section>
    </>
  );
}
