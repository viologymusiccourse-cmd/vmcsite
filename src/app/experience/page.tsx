import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = { title: "Viology Experience" };

export default function ExperiencePage() {
  return (
    <>
      <section className="page-hero" style={{ backgroundImage: "url('https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=1800&q=70&auto=format&fit=crop')" }}>
        <div className="container reveal">
          <div className="breadcrumb"><Link href="/">Home</Link> / Viology Experience</div>
          <p className="eyebrow">Viology Experience</p>
          <h1>The Viology Experience</h1>
          <p className="lead">Lingkungan yang hangat dan menginspirasi — tempat pendidikan musik berkualitas, pembelajaran personal, dan pengalaman tampil bermakna bertemu.</p>
        </div>
      </section>

      <section>
        <div className="container">
          <div className="grid grid-2">
            <div className="card reveal">
              <div className="thumb" style={{ backgroundImage: "url('https://images.unsplash.com/photo-1507838153414-b4b713384a76?w=1000&q=70&auto=format&fit=crop')" }} />
              <div className="body"><h3>Professional &amp; Competent Teachers</h3><p>Tim pengajar kami terdiri dari musisi profesional, lulusan sekolah musik, dan pemegang diploma musik. Ketulusan, semangat, dan cinta pada musik adalah komitmen kami.</p></div>
            </div>
            <div className="card reveal">
              <div className="thumb" style={{ backgroundImage: "url('https://images.unsplash.com/photo-1513883049090-d0b7439799bf?w=1000&q=70&auto=format&fit=crop')" }} />
              <div className="body"><h3>International Curriculum &amp; Examination</h3><p>Kurikulum kami disesuaikan dengan sistem pendidikan Indonesia dan dirancang memenuhi standar ujian musik internasional.</p></div>
            </div>
            <div className="card reveal">
              <div className="thumb" style={{ backgroundImage: "url('https://images.unsplash.com/photo-1465847899084-d164df4dedc6?w=1000&q=70&auto=format&fit=crop')" }} />
              <div className="body"><h3>Annual Concert &amp; Recitals</h3><p>Setiap siswa mendapat kesempatan tampil di panggung profesional lewat konser tahunan dan recital rutin.</p></div>
            </div>
            <div className="card reveal">
              <div className="thumb" style={{ backgroundImage: "url('https://images.unsplash.com/photo-1519892300165-cb5542fb47c7?w=1000&q=70&auto=format&fit=crop')" }} />
              <div className="body"><h3>Comfortable Facilities</h3><p>Ruang kelas kedap suara, instrumen berkualitas, dan ruang tunggu yang nyaman bagi orang tua.</p></div>
            </div>
            <div className="card reveal">
              <div className="thumb" style={{ backgroundImage: "url('https://images.unsplash.com/photo-1516280440614-37939bbacd81?w=1000&q=70&auto=format&fit=crop')" }} />
              <div className="body"><h3>Competitions &amp; Masterclasses</h3><p>Bimbingan mengikuti kompetisi musik serta masterclass bersama musisi tamu.</p></div>
            </div>
            <div className="card reveal">
              <div className="thumb" style={{ backgroundImage: "url('https://images.unsplash.com/photo-1514119412350-e174d90d280e?w=1000&q=70&auto=format&fit=crop')" }} />
              <div className="body"><h3>Personalized Progress</h3><p>Rapor semesteran dan komunikasi rutin dengan orang tua untuk memantau perkembangan.</p></div>
            </div>
          </div>
        </div>
      </section>

      <section className="section-img" style={{ backgroundImage: "url('https://images.unsplash.com/photo-1520523839897-bd0b52f945a0?w=1800&q=70&auto=format&fit=crop')" }}>
        <div className="container reveal">
          <blockquote>“Music can change the world because it can change people.”<cite>— Bono</cite></blockquote>
        </div>
      </section>
    </>
  );
}
