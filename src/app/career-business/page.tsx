import type { Metadata } from "next";
import Link from "next/link";
import { waLink } from "@/lib/site";
import { WhatsAppForm } from "@/components/WhatsAppForm";

export const metadata: Metadata = { title: "Career & Business" };

export default function CareerBusinessPage() {
  return (
    <>
      <section className="page-hero" style={{ backgroundImage: "url('https://images.unsplash.com/photo-1519892300165-cb5542fb47c7?w=1800&q=70&auto=format&fit=crop')" }}>
        <div className="container reveal">
          <div className="breadcrumb"><Link href="/">Home</Link> / Career &amp; Business</div>
          <p className="eyebrow">Career &amp; Business</p>
          <h1>Career &amp; Business</h1>
          <p className="lead">Where talent meets opportunity. Jelajahi jalur karier dan kolaborasi bisnis yang memberi dampak.</p>
        </div>
      </section>

      <section>
        <div className="container split reveal" style={{ alignItems: "start" }}>
          <div>
            <div className="gold-line" />
            <h2 className="section-title">Teaching at Viology</h2>
            <p className="text-lg">Jika kamu:</p>
            <ul className="check-list">
              <li>Energik</li>
              <li>Suka bekerja dengan anak-anak</li>
              <li>Cinta musik</li>
              <li>Berpikiran terbuka &amp; kreatif</li>
            </ul>
            <p className="text-lg" style={{ marginTop: 20 }}>
              dan ingin bergabung dengan tim pengajar kami, kirimkan CV kamu lewat WhatsApp kami. Pengalaman tidak wajib, tetapi komitmen adalah KEHARUSAN. Diutamakan memiliki kualifikasi musik yang baik.
            </p>
            <a className="btn btn-gold" style={{ marginTop: 26 }} href={waLink("Halo Viology Music Course, saya ingin melamar sebagai pengajar musik.")} target="_blank" rel="noopener noreferrer">
              Apply via WhatsApp
            </a>
          </div>
          <div>
            <div className="gold-line" />
            <h2 className="section-title">Business Opportunity</h2>
            <p className="text-lg">
              Jika kamu memiliki semangat yang sama terhadap pendidikan musik dan nilai-nilai kami, mari bermitra bersama Viology Music Course. Kami menyediakan kurikulum, pelatihan guru, sistem operasional, dan dukungan pemasaran.
            </p>
            <ul className="check-list">
              <li>Kurikulum &amp; materi ajar siap pakai</li>
              <li>Pelatihan guru &amp; staf</li>
              <li>Dukungan branding &amp; marketing</li>
              <li>Pendampingan operasional</li>
            </ul>
            <a className="btn btn-outline" style={{ marginTop: 26 }} href={waLink("Halo Viology Music Course, saya tertarik dengan Business Opportunity / kemitraan.")} target="_blank" rel="noopener noreferrer">
              Contact Us
            </a>
          </div>
        </div>
      </section>

      <section className="section-dark">
        <div className="container" style={{ maxWidth: 760 }}>
          <div className="center reveal" style={{ marginBottom: 36 }}>
            <div className="gold-line" />
            <h2 className="section-title">Quick Application</h2>
            <p className="section-sub">Isi form di bawah, akan diteruskan ke WhatsApp kami.</p>
          </div>
          <WhatsAppForm heading="Lamaran / Kemitraan dari website Viology">
            <div className="row">
              <div><label>Nama Lengkap</label><input name="Nama" required /></div>
              <div><label>No. WhatsApp</label><input name="WhatsApp" required /></div>
            </div>
            <div className="row">
              <div><label>Email (opsional)</label><input name="Email" type="email" /></div>
              <div>
                <label>Minat</label>
                <select name="Minat">
                  <option>Mengajar</option>
                  <option>Kemitraan / Buka Cabang</option>
                </select>
              </div>
            </div>
            <div><label>Instrumen / Pesan</label><textarea name="Pesan" /></div>
          </WhatsAppForm>
        </div>
      </section>
    </>
  );
}
