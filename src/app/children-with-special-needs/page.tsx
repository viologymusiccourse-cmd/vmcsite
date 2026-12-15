import type { Metadata } from "next";
import Link from "next/link";
import { waLink } from "@/lib/site";

export const metadata: Metadata = { title: "Children With Special Needs" };

export default function SpecialNeedsPage() {
  return (
    <>
      <section className="page-hero" style={{ backgroundImage: "url('https://images.unsplash.com/photo-1514119412350-e174d90d280e?w=1800&q=70&auto=format&fit=crop')" }}>
        <div className="container reveal">
          <div className="breadcrumb"><Link href="/">Home</Link> / <Link href="/programs">Programs</Link> / Children With Special Needs</div>
          <p className="eyebrow">Programs</p>
          <h1>Children With Special Needs</h1>
          <p className="lead">Setiap anak berhak merasakan keindahan musik.</p>
        </div>
      </section>

      <section>
        <div className="container split reveal">
          <div>
            <div className="gold-line" />
            <h2 className="section-title">Everyone Is Welcome</h2>
            <p className="text-lg">Anak berkebutuhan khusus sangat diterima di Viology Music Course. Kami percaya pelajaran musik memberikan kesempatan bermakna untuk belajar, berekspresi, berkreasi, dan bertumbuh secara pribadi.</p>
            <p className="text-lg" style={{ marginTop: 16 }}>Guru kami menyesuaikan metode, tempo belajar, dan materi dengan kebutuhan masing-masing anak, dengan komunikasi rutin bersama orang tua.</p>
          </div>
          <img src="https://images.unsplash.com/photo-1513883049090-d0b7439799bf?w=1200&q=70&auto=format&fit=crop" alt="Special needs" loading="lazy" />
        </div>
      </section>

      <section className="section-dark">
        <div className="container">
          <div className="center reveal" style={{ marginBottom: 48 }}><div className="gold-line" /><h2 className="section-title">Benefits</h2></div>
          <div className="grid grid-4">
            <div className="card reveal"><div className="body"><div className="icon">♥</div><h3>Emotional</h3><p>Ruang aman untuk mengekspresikan perasaan.</p></div></div>
            <div className="card reveal"><div className="body"><div className="icon">✋</div><h3>Motor Skills</h3><p>Melatih koordinasi dan motorik halus.</p></div></div>
            <div className="card reveal"><div className="body"><div className="icon">◎</div><h3>Focus</h3><p>Meningkatkan atensi dan konsentrasi.</p></div></div>
            <div className="card reveal"><div className="body"><div className="icon">☺</div><h3>Social</h3><p>Membangun interaksi dan rasa percaya diri.</p></div></div>
          </div>
        </div>
      </section>

      <section className="cta">
        <div className="container reveal">
          <h2>Let&apos;s <span className="gold">Talk</span></h2>
          <p>Ceritakan kebutuhan anak Anda, kami akan menyiapkan pendekatan terbaik.</p>
          <a className="btn btn-gold" href={waLink("Halo Viology Music Course, saya ingin konsultasi program Children With Special Needs.")} target="_blank" rel="noopener noreferrer">
            Consult Now
          </a>
        </div>
      </section>
    </>
  );
}
