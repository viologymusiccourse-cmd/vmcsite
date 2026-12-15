import type { Metadata } from "next";
import Link from "next/link";
import { waLink } from "@/lib/site";

export const metadata: Metadata = { title: "Diploma" };

export default function DiplomaPage() {
  return (
    <>
      <section className="page-hero" style={{ backgroundImage: "url('https://images.unsplash.com/photo-1465847899084-d164df4dedc6?w=1800&q=70&auto=format&fit=crop')" }}>
        <div className="container reveal">
          <div className="breadcrumb"><Link href="/">Home</Link> / <Link href="/programs">Programs</Link> / Diploma</div>
          <p className="eyebrow">Programs</p>
          <h1>Diploma</h1>
          <p className="lead">Program intensif menuju pendidikan tinggi dan karier profesional di bidang musik.</p>
        </div>
      </section>

      <section>
        <div className="container split reveal">
          <div>
            <div className="gold-line" />
            <h2 className="section-title">Who Is It For?</h2>
            <p className="text-lg">Program ini mempersiapkan siswa yang ingin melanjutkan studi musik ke universitas, mengikuti kursus tambahan di luar kampus musik, atau berkarier sebagai guru musik maupun musisi profesional.</p>
            <ul className="check-list">
              <li>Persiapan audisi universitas musik</li>
              <li>Teaching diploma &amp; pedagogi</li>
              <li>Performance diploma</li>
              <li>Teori lanjutan, harmoni, dan sejarah musik</li>
            </ul>
          </div>
          <img src="https://images.unsplash.com/photo-1507838153414-b4b713384a76?w=1200&q=70&auto=format&fit=crop" alt="Diploma" loading="lazy" />
        </div>
      </section>

      <section className="section-dark">
        <div className="container">
          <div className="grid grid-3">
            <div className="card reveal"><div className="body"><div className="num">01</div><h3>Audition Prep</h3><p>Repertoar, teknik, dan mental tampil untuk audisi.</p></div></div>
            <div className="card reveal"><div className="body"><div className="num">02</div><h3>Pedagogy</h3><p>Metode mengajar musik untuk berbagai usia.</p></div></div>
            <div className="card reveal"><div className="body"><div className="num">03</div><h3>Recital</h3><p>Recital mandiri sebagai puncak program.</p></div></div>
          </div>
        </div>
      </section>

      <section className="cta">
        <div className="container reveal">
          <h2>Take the <span className="gold">Next Step</span></h2>
          <p>Konsultasikan rencana studi musikmu bersama kami.</p>
          <a className="btn btn-gold" href={waLink("Halo Viology Music Course, saya ingin konsultasi Program Diploma.")} target="_blank" rel="noopener noreferrer">
            Consult Now
          </a>
        </div>
      </section>
    </>
  );
}
