import type { Metadata } from "next";
import Link from "next/link";
import { waLink } from "@/lib/site";

export const metadata: Metadata = { title: "Baby Class" };

export default function BabyClassPage() {
  return (
    <>
      <section className="page-hero" style={{ backgroundImage: "url('https://images.unsplash.com/photo-1511379938547-c1f69419868d?w=1800&q=70&auto=format&fit=crop')" }}>
        <div className="container reveal">
          <div className="breadcrumb"><Link href="/">Home</Link> / <Link href="/programs">Programs</Link> / Baby Class</div>
          <p className="eyebrow">Programs</p>
          <h1>Baby Class</h1>
          <p className="lead">Manfaat belajar musik sejak usia dini.</p>
        </div>
      </section>

      <section>
        <div className="container split reveal">
          <div>
            <div className="gold-line" />
            <h2 className="section-title">Little Musicians</h2>
            <p className="text-lg">Belajar musik sejak dini membantu meningkatkan motorik halus, mendorong anak berekspresi lewat bernyanyi, melatih rasa ritme dan gerak ritmis, bermain bersama (ensemble), serta membangun keseimbangan dan koordinasi.</p>
            <ul className="check-list">
              <li>Usia 1,5 – 4 tahun (didampingi orang tua)</li>
              <li>Kelas kelompok kecil</li>
              <li>Bernyanyi, bergerak, dan bermain alat perkusi</li>
              <li>Persiapan menuju kelas instrumen</li>
            </ul>
          </div>
          <img src="https://images.unsplash.com/photo-1520523839897-bd0b52f945a0?w=1200&q=70&auto=format&fit=crop" alt="Baby class" loading="lazy" />
        </div>
      </section>

      <section className="section-dark">
        <div className="container grid grid-3">
          <div className="card reveal"><div className="body"><div className="icon">♫</div><h3>Singing</h3><p>Mengenal nada dan kosakata lewat lagu.</p></div></div>
          <div className="card reveal"><div className="body"><div className="icon">♩</div><h3>Rhythm &amp; Movement</h3><p>Bergerak mengikuti ketukan musik.</p></div></div>
          <div className="card reveal"><div className="body"><div className="icon">❖</div><h3>Ensemble Play</h3><p>Bermain musik bersama teman-teman.</p></div></div>
        </div>
      </section>

      <section className="cta">
        <div className="container reveal">
          <h2>Start Them <span className="gold">Early</span></h2>
          <p>Daftarkan si kecil untuk kelas trial Baby Class.</p>
          <a className="btn btn-gold" href={waLink("Halo Viology Music Course, saya ingin trial Baby Class untuk anak saya.")} target="_blank" rel="noopener noreferrer">
            Book a Trial Class
          </a>
        </div>
      </section>
    </>
  );
}
