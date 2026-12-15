import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = { title: "About Us" };

export default function AboutUsPage() {
  return (
    <>
      <section className="page-hero" style={{ backgroundImage: "url('https://images.unsplash.com/photo-1465847899084-d164df4dedc6?w=1800&q=70&auto=format&fit=crop')" }}>
        <div className="container reveal">
          <div className="breadcrumb"><Link href="/">Home</Link> / About Us</div>
          <p className="eyebrow">About Us</p>
          <h1>Viology Music Course</h1>
          <p className="lead">Good music shapes hearts &amp; minds — pendidikan musik berkualitas dan penuh makna.</p>
        </div>
      </section>

      <section>
        <div className="container split reveal">
          <div className="prose">
            <div className="gold-line" />
            <h2 className="section-title">About</h2>
            <p className="text-lg">Viology Music Course berkomitmen memberikan pendidikan musik terbaik yang mudah diakses oleh setiap siswa — mulai dari anak-anak hingga dewasa.</p>
            <p className="text-lg">Dengan metode pengajaran yang terstruktur dan penuh perhatian, Viology terus menjaga konsistensi kualitas belajar agar setiap siswa dapat berkembang secara maksimal.</p>
          </div>
          <img src="https://images.unsplash.com/photo-1513883049090-d0b7439799bf?w=1200&q=70&auto=format&fit=crop" alt="Siswa bermain piano" loading="lazy" />
        </div>
      </section>

      <section className="section-dark">
        <div className="container split reverse reveal">
          <div className="prose">
            <div className="gold-line" />
            <h2 className="section-title">Our Belief</h2>
            <p className="text-lg">Kami percaya setiap siswa dapat belajar, tumbuh, dan berkembang lewat musik ketika diberi kesempatan, bimbingan, dan dorongan yang tepat. Perkembangan musikal adalah perjalanan yang memadukan pengajaran berkualitas, latihan yang konsisten, dan pengalaman tampil yang bermakna.</p>
          </div>
          <img src="https://images.unsplash.com/photo-1514119412350-e174d90d280e?w=1200&q=70&auto=format&fit=crop" alt="Biola" loading="lazy" />
        </div>
      </section>

      <section>
        <div className="container">
          <div className="grid grid-2">
            <div className="card reveal"><div className="body">
              <div className="icon">◎</div>
              <h3>Vision</h3>
              <p>Menjadi sekolah musik terdepan yang melahirkan musisi berkarakter, percaya diri, dan mencintai musik seumur hidup.</p>
            </div></div>
            <div className="card reveal"><div className="body">
              <div className="icon">✦</div>
              <h3>Mission</h3>
              <ul className="check-list">
                <li>Menyediakan kurikulum musik terstruktur berstandar internasional.</li>
                <li>Menghadirkan guru profesional yang tulus dan bersemangat.</li>
                <li>Memberi panggung dan pengalaman tampil bagi setiap siswa.</li>
                <li>Membangun disiplin, kreativitas, dan karakter lewat musik.</li>
              </ul>
            </div></div>
          </div>
        </div>
      </section>

      <section className="section-dark cta">
        <div className="container reveal">
          <h2>Meet Our <span className="gold">School Director</span></h2>
          <p>Kenali sosok di balik kurikulum dan visi Viology Music Course.</p>
          <Link href="/school-director" className="btn btn-outline">
            School Director
          </Link>
        </div>
      </section>
    </>
  );
}
