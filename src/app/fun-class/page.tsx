import type { Metadata } from "next";
import Link from "next/link";
import { waLink } from "@/lib/site";

export const metadata: Metadata = { title: "Fun Class" };

export default function FunClassPage() {
  return (
    <>
      <section className="page-hero" style={{ backgroundImage: "url('https://images.unsplash.com/photo-1516280440614-37939bbacd81?w=1800&q=70&auto=format&fit=crop')" }}>
        <div className="container reveal">
          <div className="breadcrumb"><Link href="/">Home</Link> / <Link href="/programs">Programs</Link> / Fun Class</div>
          <p className="eyebrow">Programs</p>
          <h1>Fun Class</h1>
          <p className="lead">Pernah main piano? Ingin memainkan lagu favorit? Atau ingin jadi penyanyi yang lebih baik?</p>
        </div>
      </section>

      <section>
        <div className="container split reveal">
          <div>
            <div className="gold-line" />
            <h2 className="section-title">Play for Joy</h2>
            <p className="text-lg">Fun Class adalah program santai untuk siswa (terutama dewasa) yang tertarik pada musik dan ingin bermain untuk kesenangan, tanpa ujian. Kurikulum dirancang secara individual sesuai permintaan siswa.</p>
            <p className="text-lg" style={{ marginTop: 16 }}>Siswa yang ingin mengiringi ibadah gereja sangat direkomendasikan mengambil program ini.</p>
            <ul className="check-list">
              <li>Tanpa ujian, tanpa tekanan</li>
              <li>Pilih lagu sesuai selera</li>
              <li>Jadwal fleksibel</li>
              <li>Cocok untuk pemula dewasa</li>
            </ul>
          </div>
          <img src="https://images.unsplash.com/photo-1511379938547-c1f69419868d?w=1200&q=70&auto=format&fit=crop" alt="Fun class" loading="lazy" />
        </div>
      </section>

      <section className="section-dark cta">
        <div className="container reveal">
          <h2>Your Music, <span className="gold">Your Way</span></h2>
          <p>Ceritakan lagu yang ingin kamu mainkan, kami siapkan kurikulumnya.</p>
          <a className="btn btn-gold" href={waLink("Halo Viology Music Course, saya tertarik dengan Fun Class.")} target="_blank" rel="noopener noreferrer">
            Book a Trial Class
          </a>
        </div>
      </section>
    </>
  );
}
