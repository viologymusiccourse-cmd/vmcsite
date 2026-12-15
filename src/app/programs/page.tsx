import type { Metadata } from "next";
import Link from "next/link";
import { waLink } from "@/lib/site";

export const metadata: Metadata = { title: "Programs" };

export default function ProgramsPage() {
  return (
    <>
      <section className="page-hero" style={{ backgroundImage: "url('https://images.unsplash.com/photo-1520523839897-bd0b52f945a0?w=1800&q=70&auto=format&fit=crop')" }}>
        <div className="container reveal">
          <div className="breadcrumb"><Link href="/">Home</Link> / Programs</div>
          <p className="eyebrow">Programs</p>
          <h1>Our Programs</h1>
          <p className="lead">Jalur pendidikan terstruktur untuk keunggulan dan penguasaan musik seumur hidup.</p>
        </div>
      </section>

      <section>
        <div className="container">
          <div className="grid grid-3">
            <Link href="/regular" className="card reveal">
              <div className="thumb" style={{ backgroundImage: "url('https://images.unsplash.com/photo-1513883049090-d0b7439799bf?w=900&q=70&auto=format&fit=crop')" }} />
              <div className="body"><h3>Regular Program</h3><p>Dari dasar hingga mahir. Memadukan praktik, teori musik, dan ear training. Tersedia jurusan Classical &amp; Contemporary.</p><span className="link-more">Learn More →</span></div>
            </Link>
            <Link href="/fun-class" className="card reveal">
              <div className="thumb" style={{ backgroundImage: "url('https://images.unsplash.com/photo-1516280440614-37939bbacd81?w=900&q=70&auto=format&fit=crop')" }} />
              <div className="body"><h3>Fun Class</h3><p>Program santai tanpa ujian, kurikulum dirancang sesuai keinginan siswa. Cocok untuk dewasa &amp; pelayanan gereja.</p><span className="link-more">Learn More →</span></div>
            </Link>
            <Link href="/diploma" className="card reveal">
              <div className="thumb" style={{ backgroundImage: "url('https://images.unsplash.com/photo-1465847899084-d164df4dedc6?w=900&q=70&auto=format&fit=crop')" }} />
              <div className="body"><h3>Diploma</h3><p>Program intensif untuk persiapan kuliah musik atau karier sebagai guru &amp; musisi profesional.</p><span className="link-more">Learn More →</span></div>
            </Link>
            <Link href="/children-with-special-needs" className="card reveal">
              <div className="thumb" style={{ backgroundImage: "url('https://images.unsplash.com/photo-1514119412350-e174d90d280e?w=900&q=70&auto=format&fit=crop')" }} />
              <div className="body"><h3>Children With Special Needs</h3><p>Pendekatan personal dan sabar untuk belajar, ekspresi diri, dan pertumbuhan.</p><span className="link-more">Learn More →</span></div>
            </Link>
            <Link href="/baby-class" className="card reveal">
              <div className="thumb" style={{ backgroundImage: "url('https://images.unsplash.com/photo-1511379938547-c1f69419868d?w=900&q=70&auto=format&fit=crop')" }} />
              <div className="body"><h3>Baby Class</h3><p>Musik sejak dini untuk motorik halus, ritme, gerak, keseimbangan, dan koordinasi.</p><span className="link-more">Learn More →</span></div>
            </Link>
            <div className="card reveal" style={{ justifyContent: "center" }}>
              <div className="body" style={{ justifyContent: "center", textAlign: "center" }}>
                <h3>Not sure which one?</h3>
                <p style={{ flex: 0, marginBottom: 22 }}>Ikuti trial class, kami bantu pilihkan program yang paling cocok.</p>
                <a className="btn btn-gold" href={waLink("Halo Viology Music Course, saya bingung pilih program. Boleh dibantu?")} target="_blank" rel="noopener noreferrer">
                  Book a Trial Class
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section-dark">
        <div className="container center reveal">
          <div className="gold-line" />
          <h2 className="section-title">Instruments</h2>
          <p className="section-sub" style={{ marginBottom: 36 }}>Pilihan instrumen yang tersedia di Viology Music Course.</p>
          <div className="grid grid-4">
            {["Piano", "Vocal", "Violin", "Guitar", "Drum", "Cello", "Flute", "Music Theory"].map((inst) => (
              <div className="card" key={inst}><div className="body"><h3>{inst}</h3></div></div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
