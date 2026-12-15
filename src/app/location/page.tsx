import type { Metadata } from "next";
import Link from "next/link";
import { SITE, waLink } from "@/lib/site";

export const metadata: Metadata = { title: "Location" };

export default function LocationPage() {
  return (
    <>
      <section className="page-hero" style={{ backgroundImage: "url('https://images.unsplash.com/photo-1519892300165-cb5542fb47c7?w=1800&q=70&auto=format&fit=crop')" }}>
        <div className="container reveal">
          <div className="breadcrumb"><Link href="/">Home</Link> / Location</div>
          <p className="eyebrow">Location</p>
          <h1>Our Locations</h1>
          <p className="lead">Hubungi kami untuk jadwal kelas &amp; kunjungan. Kami siap membantu memulai perjalanan musikmu.</p>
        </div>
      </section>

      <section>
        <div className="container" style={{ maxWidth: 860 }}>
          <div className="branch reveal">
            <iframe
              className="map"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              src={SITE.mapsEmbed}
              title="Map Viology Music Course"
            />
            <div className="body">
              <h3>Viology Music Course – Parongpong, Bandung Barat</h3>
              <p>
                {SITE.address}
                <br />
                Hubungi kami via WhatsApp untuk jadwal kelas &amp; kunjungan.
              </p>
              <div className="actions">
                <a className="btn btn-gold" href={SITE.mapsUrl} target="_blank" rel="noopener noreferrer">
                  Directions
                </a>
                <a className="btn btn-outline" href={waLink("Halo Viology Music Course, saya ingin info jadwal & kunjungan lokasi.")} target="_blank" rel="noopener noreferrer">
                  WhatsApp
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
