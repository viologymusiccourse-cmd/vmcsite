import Link from "next/link";
import { waLink } from "@/lib/site";

const Chevron = () => (
  <svg className="chev" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3">
    <path d="M9 6l6 6-6 6" />
  </svg>
);

export default function HomePage() {
  return (
    <>
      <section
        className="hero"
        style={{ backgroundImage: "url('https://images.unsplash.com/photo-1520523839897-bd0b52f945a0?w=1800&q=70&auto=format&fit=crop')" }}
      >
        <div className="bg" />
        <div className="content reveal">
          <h1>
            Viology
            <br />
            Music Course
          </h1>
          <p>Good music shapes hearts &amp; minds</p>
          <div className="actions">
            <a className="btn btn-gold" href={waLink("Halo Viology Music Course, saya ingin booking Trial Class.")} target="_blank" rel="noopener noreferrer">
              Book a Trial Class
            </a>
            <Link className="btn btn-outline" href="/programs">
              Explore Programs <Chevron />
            </Link>
          </div>
        </div>
      </section>

      <section
        className="section-img"
        style={{ backgroundImage: "url('https://images.unsplash.com/photo-1465847899084-d164df4dedc6?w=1800&q=70&auto=format&fit=crop')" }}
      >
        <div className="container reveal" style={{ maxWidth: 900 }}>
          <div className="gold-line" />
          <h2 className="section-title">
            The Art of
            <br />
            Excellence
          </h2>
          <p className="text-lg">
            Selamat datang di Viology Music Course! Kami senang kamu tertarik mengenal lebih jauh program-program musik kami. Kurikulum kami disusun secara menyeluruh dan diajarkan oleh guru-guru yang peduli, penuh perhatian, dan bersemangat — yang menumbuhkan kecintaan pada musik seumur hidup. Mari berbagi kebahagiaan lewat musik bersama kami.
          </p>
          <Link href="/about-us" className="link-more">
            About Us <Chevron />
          </Link>
        </div>
      </section>

      <section className="section-dark" style={{ padding: "70px 0" }}>
        <div className="container stats reveal">
          <div className="stat"><div className="n">15+</div><div className="l">Tahun Pengalaman</div></div>
          <div className="stat"><div className="n">1.200+</div><div className="l">Siswa Aktif &amp; Alumni</div></div>
          <div className="stat"><div className="n">40+</div><div className="l">Guru Profesional</div></div>
          <div className="stat"><div className="n">5</div><div className="l">Program Unggulan</div></div>
        </div>
      </section>

      <section>
        <div className="container">
          <div className="split reveal">
            <div>
              <div className="gold-line" />
              <h2 className="section-title">Learn Through a Structured Musical Journey</h2>
              <p className="text-lg">
                Setiap siswa mengikuti jalur belajar yang dirancang dengan cermat untuk mendorong kemajuan yang konsisten, kreativitas, dan rasa percaya diri. Sistem pendidikan kami memadukan standar internasional dengan bimbingan personal.
              </p>
              <Link href="/education-system" className="link-more">
                Education System <Chevron />
              </Link>
            </div>
            <img src="https://images.unsplash.com/photo-1507838153414-b4b713384a76?w=1200&q=70&auto=format&fit=crop" alt="Belajar piano" loading="lazy" />
          </div>

          <div className="grid grid-2" style={{ marginTop: 70 }}>
            <div className="card reveal">
              <div className="body">
                <div className="num">01</div>
                <h3>Grading System</h3>
                <p>
                  Sistem grading kami memberi siswa peta jalan yang jelas. Setiap level membangun keterampilan dasar sebelum melangkah ke teknik yang lebih tinggi — dinilai lewat performa, teknik, teori musik, ear training, dan perkembangan musikal secara keseluruhan.
                </p>
                <Link href="/grading-system" className="link-more">Learn More →</Link>
              </div>
            </div>
            <div className="card reveal">
              <div className="body">
                <div className="num">02</div>
                <h3>Learning Aspects</h3>
                <p>Pendidikan musik bukan sekadar memainkan alat musik. Kurikulum kami membentuk musisi yang utuh:</p>
                <ul className="check-list" style={{ marginTop: 14 }}>
                  <li>Teknik &amp; penguasaan instrumen</li>
                  <li>Teori musik &amp; sight reading</li>
                  <li>Ear training &amp; ritme</li>
                  <li>Performa &amp; kepercayaan diri di panggung</li>
                </ul>
                <Link href="/learning-aspects" className="link-more">Learn More →</Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section-dark">
        <div className="container">
          <div className="center reveal" style={{ marginBottom: 56 }}>
            <div className="gold-line" />
            <h2 className="section-title">Our Programs</h2>
            <p className="section-sub">Jalur pendidikan terstruktur untuk keunggulan dan penguasaan musik seumur hidup.</p>
          </div>
          <div className="grid grid-3">
            <Link href="/regular" className="card reveal">
              <div className="thumb" style={{ backgroundImage: "url('https://images.unsplash.com/photo-1513883049090-d0b7439799bf?w=900&q=70&auto=format&fit=crop')" }} />
              <div className="body"><h3>Regular Program</h3><p>Untuk semua yang ingin belajar musik dari dasar hingga mahir. Memadukan praktik, teori musik, dan ear training.</p><span className="link-more">Learn More →</span></div>
            </Link>
            <Link href="/fun-class" className="card reveal">
              <div className="thumb" style={{ backgroundImage: "url('https://images.unsplash.com/photo-1516280440614-37939bbacd81?w=900&q=70&auto=format&fit=crop')" }} />
              <div className="body"><h3>Fun Class</h3><p>Program santai (terutama dewasa) untuk bermain lagu favorit atau jadi penyanyi yang lebih baik — tanpa ujian, kurikulum sesuai permintaan.</p><span className="link-more">Learn More →</span></div>
            </Link>
            <Link href="/diploma" className="card reveal">
              <div className="thumb" style={{ backgroundImage: "url('https://images.unsplash.com/photo-1465847899084-d164df4dedc6?w=900&q=70&auto=format&fit=crop')" }} />
              <div className="body"><h3>Diploma</h3><p>Program intensif untuk persiapan kuliah musik atau karier sebagai guru dan musisi profesional.</p><span className="link-more">Learn More →</span></div>
            </Link>
            <Link href="/children-with-special-needs" className="card reveal">
              <div className="thumb" style={{ backgroundImage: "url('https://images.unsplash.com/photo-1514119412350-e174d90d280e?w=900&q=70&auto=format&fit=crop')" }} />
              <div className="body"><h3>Children With Special Needs</h3><p>Musik sebagai ruang belajar, ekspresi diri, kreativitas, dan pertumbuhan pribadi untuk anak berkebutuhan khusus.</p><span className="link-more">Learn More →</span></div>
            </Link>
            <Link href="/baby-class" className="card reveal">
              <div className="thumb" style={{ backgroundImage: "url('https://images.unsplash.com/photo-1511379938547-c1f69419868d?w=900&q=70&auto=format&fit=crop')" }} />
              <div className="body"><h3>Baby Class</h3><p>Mengenal musik sejak dini untuk melatih motorik halus, rasa ritme, gerak, keseimbangan, dan koordinasi.</p><span className="link-more">Learn More →</span></div>
            </Link>
            <Link href="/career-business" className="card reveal">
              <div className="thumb" style={{ backgroundImage: "url('https://images.unsplash.com/photo-1519892300165-cb5542fb47c7?w=900&q=70&auto=format&fit=crop')" }} />
              <div className="body"><h3>Career &amp; Business</h3><p>Mengajar di Viology atau bermitra membuka cabang. Tumbuh bersama kami.</p><span className="link-more">Learn More →</span></div>
            </Link>
          </div>
        </div>
      </section>

      <section
        className="section-img"
        style={{ backgroundImage: "url('https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=1800&q=70&auto=format&fit=crop')" }}
      >
        <div className="container reveal">
          <blockquote>
            “Where words fail, music speaks.”
            <cite>— Hans Christian Andersen</cite>
          </blockquote>
        </div>
      </section>

      <section className="cta">
        <div className="container reveal">
          <h2>
            Good Music Shapes
            <br />
            <span className="gold">Hearts &amp; Minds</span>
          </h2>
          <p>Mulai perjalanan musikmu hari ini. Coba kelas trial dan rasakan pengalaman belajar di Viology Music Course.</p>
          <div className="actions-row">
            <a className="btn btn-gold" href={waLink("Halo Viology Music Course, saya ingin booking Trial Class.")} target="_blank" rel="noopener noreferrer">
              Book a Trial Class
            </a>
            <Link className="btn btn-outline" href="/location">
              Find a Location
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
