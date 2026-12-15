import type { Metadata } from "next";
import Link from "next/link";
import { waLink } from "@/lib/site";

export const metadata: Metadata = { title: "The Gift of Music" };

export default function GiftOfMusicPage() {
  return (
    <>
      <section className="page-hero" style={{ backgroundImage: "url('https://images.unsplash.com/photo-1520523839897-bd0b52f945a0?w=1800&q=70&auto=format&fit=crop')" }}>
        <div className="container reveal">
          <div className="breadcrumb"><Link href="/">Home</Link> / The Gift of Music</div>
          <p className="eyebrow">The Gift of Music</p>
          <h1>The Gift of Music</h1>
          <p className="lead">Musik adalah hadiah abadi dari orang tua untuk anak.</p>
        </div>
      </section>

      <section>
        <div className="container split reveal">
          <div>
            <div className="gold-line" />
            <h2 className="section-title">An Investment for the Future</h2>
            <p className="text-lg">Keterampilan musik tak lekang waktu dan menjadi investasi untuk masa depan anak-anak kita. Bukan hanya bagi yang ingin bermain secara profesional — bermain alat musik membuka banyak kemungkinan baik yang memperkaya hidup.</p>
          </div>
          <img src="https://images.unsplash.com/photo-1513883049090-d0b7439799bf?w=1200&q=70&auto=format&fit=crop" alt="Gift of music" loading="lazy" />
        </div>
      </section>

      <section className="section-dark">
        <div className="container">
          <div className="center reveal" style={{ marginBottom: 48 }}>
            <div className="gold-line" />
            <h2 className="section-title">Some of the Many Gifts of Music</h2>
          </div>
          <div className="grid grid-4">
            <div className="card reveal"><div className="body"><div className="icon">◐</div><h3>Brain Balance</h3><p>Keseimbangan otak kanan dan kiri.</p></div></div>
            <div className="card reveal"><div className="body"><div className="icon">◎</div><h3>Discipline &amp; Focus</h3><p>Melatih disiplin dan fokus pikiran.</p></div></div>
            <div className="card reveal"><div className="body"><div className="icon">★</div><h3>Achievement</h3><p>Rasa pencapaian dan keunggulan.</p></div></div>
            <div className="card reveal"><div className="body"><div className="icon">👁</div><h3>Coordination</h3><p>Respon mata dan koordinasi yang baik.</p></div></div>
            <div className="card reveal"><div className="body"><div className="icon">✋</div><h3>Motor Movement</h3><p>Menstimulasi gerak motorik yang lancar.</p></div></div>
            <div className="card reveal"><div className="body"><div className="icon">☁</div><h3>Stress Relief</h3><p>Meredakan stres dan menenangkan pikiran.</p></div></div>
            <div className="card reveal"><div className="body"><div className="icon">✦</div><h3>Creative Thinking</h3><p>Belajar berpikir kreatif.</p></div></div>
            <div className="card reveal"><div className="body"><div className="icon">⚙</div><h3>Problem Solving</h3><p>Belajar memecahkan masalah secara efektif.</p></div></div>
          </div>
        </div>
      </section>

      <section className="cta">
        <div className="container reveal">
          <h2>Give the <span className="gold">Gift of Music</span></h2>
          <p>Hadiah terbaik untuk tumbuh kembang anak dimulai dari satu kelas.</p>
          <a className="btn btn-gold" href={waLink("Halo Viology Music Course, saya ingin booking Trial Class.")} target="_blank" rel="noopener noreferrer">
            Book a Trial Class
          </a>
        </div>
      </section>
    </>
  );
}
